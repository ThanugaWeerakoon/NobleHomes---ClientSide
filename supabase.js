import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env?.VITE_SUPABASE_URL ||
  "https://rgbgzgpkrnektfkygizm.supabase.co";
const supabasePublishableKey =
  import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_-W49mChloXdgSdl4n2T2lA_bwyqnyxU";

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

export const PROPERTY_MEDIA_BUCKET = "property-media";
export const FALLBACK_PROPERTY_IMAGE = "/default-image.svg";

/**
 * Resolve a stored media value (full URL or storage object path) to a usable URL.
 */
export function getPropertyMediaUrl(pathOrUrl) {
  if (!pathOrUrl) return FALLBACK_PROPERTY_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl) || pathOrUrl.startsWith("/")) {
    return pathOrUrl;
  }
  const { data } = supabase.storage
    .from(PROPERTY_MEDIA_BUCKET)
    .getPublicUrl(pathOrUrl);
  return data?.publicUrl || FALLBACK_PROPERTY_IMAGE;
}

/**
 * Swap broken or blocked images to the local fallback image without looping.
 */
export function handlePropertyImageError(event) {
  const img = event.currentTarget;
  img.onerror = null;
  img.src = FALLBACK_PROPERTY_IMAGE;
}

/**
 * Map a snake_case `public.properties` row into the camelCase shape used by UI components.
 */
export function mapPropertyRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title ?? "",
    address: row.address ?? "",
    price: row.price !== null && row.price !== undefined ? Number(row.price) : null,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    rooms: row.rooms,
    parkingAvailable: row.parking_available,
    parkingSpace: row.parking_space,
    perches: row.perches,
    landUnit: row.land_unit,
    floorArea: row.floor_area,
    noOfFloors: row.no_of_floors,
    furnishedStatus: row.furnished_status,
    ageOfBuilding: row.age_of_building,
    roadWidth: row.road_width,
    description: row.description ?? "",
    propertyFeatures: Array.isArray(row.property_features) ? row.property_features : [],
    town: row.town ?? "",
    city: row.city ?? "",
    propertyType: row.property_type ?? "",
    mapUrl: row.map_url ?? "",
    imageUrls: Array.isArray(row.image_urls) ? row.image_urls : [],
    videoUrls: Array.isArray(row.video_urls) ? row.video_urls : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
