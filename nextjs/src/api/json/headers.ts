const JSON_MEDIA_TYPE = "application/json";

export const JSON_HEADERS = {
  accept: { Accept: JSON_MEDIA_TYPE },
  contentType: { "Content-Type": JSON_MEDIA_TYPE },
} as const;

export function hasJsonContentType(response: Response) {
  const mediaType = response.headers.get("Content-Type")?.split(";", 1)[0];
  return mediaType?.trim().toLowerCase() === JSON_MEDIA_TYPE;
}
