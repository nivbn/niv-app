const MET_API_BASE = "https://collectionapi.metmuseum.org/public/collection/v1";

export interface ArtObject {
  objectID: number;
  title: string;
  artistDisplayName: string;
  primaryImage: string;
  primaryImageSmall: string;
  department: string;
  objectDate: string;
  medium: string;
  culture: string;
  period: string;
  dynasty: string;
  reign: string;
  portfolio: string;
  artistRole: string;
  artistPrefix: string;
  artistDisplayBio: string;
  artistSuffix: string;
  artistAlphaSort: string;
  artistNationality: string;
  artistBeginDate: string;
  artistEndDate: string;
  artistGender: string;
  artistWikidata_URL: string;
  artistULAN_URL: string;
  objectDateBegin: number;
  objectDateEnd: number;
  accessionYear: string;
  accessionNumber: string;
  isPublicDomain: boolean;
  isHighlight: boolean;
  dimensions: string;
  measurements: Array<{
    elementName: string;
    elementDescription: string;
    elementMeasurements: {
      Height?: number;
      Width?: number;
      Depth?: number;
    };
  }>;
  creditLine: string;
  geographyType: string;
  city: string;
  state: string;
  county: string;
  country: string;
  region: string;
  subregion: string;
  locale: string;
  locus: string;
  excavation: string;
  river: string;
  classification: string;
  rightsAndReproduction: string;
  linkResource: string;
  metadataDate: string;
  repository: string;
  objectURL: string;
  tags: Array<{
    term: string;
    AAT_URL: string;
    Wikidata_URL: string;
  }>;
  objectWikidata_URL: string;
  isTimelineWork: boolean;
  GalleryNumber: string;
}

export interface Department {
  departmentId: number;
  displayName: string;
}

export interface ArtData {
  departmentName: string;
  artObjects: ArtObject[];
}

async function fetchWithErrorHandling(url: string): Promise<any> {
  const response = await fetch(url, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(
      `HTTP error! status: ${response.status} - Failed to fetch from Met Museum API`
    );
  }

  return response.json();
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export async function getArtData(
  departmentId: string,
  count: number
): Promise<ArtData> {
  try {
    // Get department name
    const departmentsResponse = await fetchWithErrorHandling(
      `${MET_API_BASE}/departments`
    );
    const departments: Department[] = departmentsResponse.departments;
    const department = departments.find(
      (dept) => dept.departmentId === parseInt(departmentId)
    );

    if (!department) {
      throw new Error(`Department with ID ${departmentId} not found`);
    }

    // Get all object IDs from the department
    const objectsResponse = await fetchWithErrorHandling(
      `${MET_API_BASE}/objects?departmentIds=${departmentId}`
    );

    const objectIDs = objectsResponse.objectIDs as number[];

    if (!objectIDs || objectIDs.length === 0) {
      throw new Error(
        `No objects found in department ${department.displayName}`
      );
    }

    // Shuffle and select random objects
    const shuffledObjectIDs = shuffleArray(objectIDs);
    const selectedObjectIDs = shuffledObjectIDs.slice(0, count);

    // Fetch full details for selected objects
    const artObjectsPromises = selectedObjectIDs.map((objectID: number) =>
      fetchWithErrorHandling(`${MET_API_BASE}/objects/${objectID}`)
    );

    const artObjects = await Promise.all(artObjectsPromises);

    // Filter out objects without images
    const objectsWithImages = artObjects.filter(
      (obj: ArtObject) => obj.primaryImage && obj.primaryImage.length > 0
    );

    // If we don't have enough objects with images, try to get more
    if (objectsWithImages.length < count) {
      const remainingNeeded = count - objectsWithImages.length;
      const remainingObjectIDs = shuffledObjectIDs.slice(count);
      const additionalPromises = remainingObjectIDs
        .slice(0, remainingNeeded * 2) // Try 2x to account for objects without images
        .map((objectID: number) =>
          fetchWithErrorHandling(`${MET_API_BASE}/objects/${objectID}`)
        );

      const additionalObjects = await Promise.all(additionalPromises);
      const additionalWithImages = additionalObjects.filter(
        (obj: ArtObject) => obj.primaryImage && obj.primaryImage.length > 0
      );

      objectsWithImages.push(...additionalWithImages.slice(0, remainingNeeded));
    }

    return {
      departmentName: department.displayName,
      artObjects: objectsWithImages.slice(0, count),
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error occurred while fetching art data");
  }
}

