import { type NextRequest, NextResponse } from "next/server";
import {
  getResponseForBoundary,
  getResponseForListingAddress,
  getResponseForPlaceId,
  parseRequestSchema,
  parsingErrorResponse
} from "@/lib/listing_search_helpers";
import {
  geocode,
  getGeocodeParamsFromQuery,
  isListingAddressType
} from "@/lib/geocoder";
import { geocodeBoundaryQuerySchema } from "@/zod_schemas/geocodeBoundarySearchSchema";

export async function GET(request: NextRequest) {
  const {
    success,
    error,
    data: searchParams
  } = parseRequestSchema(
    geocodeBoundaryQuerySchema,
    request.nextUrl.searchParams
  );
  if (!success) {
    return parsingErrorResponse(error);
  }

  const placeIdRes = await getResponseForPlaceId(searchParams);
  if (placeIdRes) {
    return NextResponse.json(placeIdRes);
  }

  const { place_id, address } = searchParams;
  const geocodeResult = (
    await geocode(getGeocodeParamsFromQuery({ place_id, address }))
  ).data.results[0];

  if (isListingAddressType(geocodeResult.types)) {
    return NextResponse.json(await getResponseForListingAddress(geocodeResult));
  }

  return NextResponse.json(
    await getResponseForBoundary(geocodeResult, searchParams)
  );
}
