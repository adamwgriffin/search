import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getPaginationParams } from "@/lib";
import {
  getBoundaryGeometryWithBounds,
  parseRequestSchema,
  parsingErrorResponse
} from "@/lib/listing_search_helpers";
import listingSearchBoundaryView from "@/views/listingSearchBoundaryView";
import {
  type BoundarySearchParams,
  boundarySearchRequestSchema
} from "@/zod_schemas/boundarySearchRequestSchema";

export type BoundaryRequstParams = {
  params: Promise<BoundarySearchParams>;
};

export async function GET(
  request: NextRequest,
  { params }: BoundaryRequstParams
) {
  const { success, error, data } = parseRequestSchema(
    boundarySearchRequestSchema,
    request.nextUrl.searchParams,
    await params
  );
  if (!success) {
    return parsingErrorResponse(error);
  }
  const {
    query,
    params: { id }
  } = data;

  const boundary = await db.Boundary.findById(id);
  if (!boundary) {
    return NextResponse.json(
      { message: `No boundary found for boundary id ${id}.` },
      { status: 404 }
    );
  }
  const pagination = getPaginationParams(query);
  const bounds = getBoundaryGeometryWithBounds(boundary, query);
  // Map viewport bounds were included but the boundary was moved outside the
  // viewport, so there's nothing to search.
  if (bounds === null) {
    return NextResponse.json(
      listingSearchBoundaryView(boundary, null, pagination)
    );
  }
  const results = await db.Listing.findWithinBounds(bounds, query, pagination);
  return NextResponse.json(
    listingSearchBoundaryView(boundary, results, pagination)
  );
}
