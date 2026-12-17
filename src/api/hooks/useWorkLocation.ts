import { useQuery } from '@tanstack/react-query';
import api from '../api';

export interface City {
  id: string;
  name: string;
  state: string | null;
  country: string;
  isActive: boolean;
  isHiring: boolean;
}

export interface Area {
  id: string;
  cityId: string;
  name: string;
  isActive: boolean;
  isHiring: boolean;
}

interface CityListResponse {
  success: boolean;
  message: string;
  data: City[];
}

interface AreaListResponse {
  success: boolean;
  message: string;
  data: Area[];
}

export interface WorkLocation {
  id: string;
  deliveryPartnerId: string;
  cityId: string;
  areaId: string;
  city: City;
  area: Area;
  createdAt: string;
  updatedAt: string;
}

interface WorkLocationResponse {
  success: boolean;
  message: string;
  data: WorkLocation | null;
}

interface UpdateWorkLocationResponse {
  success: boolean;
  message: string;
  data: {
    workLocation: WorkLocation;
    updatedStatus: string;
  };
}

// ---- API functions ----

const fetchCities = async (): Promise<CityListResponse> => {
  try {
    console.log('CITY API REQUEST:', '/city/all');

    const response = await api.get<CityListResponse>('/city/all');

    console.log('CITY API STATUS:', response.status);
    console.log('CITY API DATA:', JSON.stringify(response.data));

    return response.data;
  } catch (error: any) {
    console.log('CITY API ERROR:', error?.response?.status);
    console.log('CITY API ERROR DATA:', error?.response?.data);
    console.log('CITY API ERROR MESSAGE:', error?.message);

    throw error;
  }
};

const fetchAreasByCity = async (cityId: string): Promise<AreaListResponse> => {
  const response = await api.get<AreaListResponse>(`/area/city/${cityId}`);
  return response.data;
};

const fetchWorkLocation = async (): Promise<WorkLocationResponse> => {
  const response = await api.get<WorkLocationResponse>('/delivery/work-location');
  return response.data;
};

export const updateWorkLocationApi = async (
  cityId: string,
  areaId: string,
): Promise<UpdateWorkLocationResponse> => {
  const response = await api.put<UpdateWorkLocationResponse>('/delivery/work-location', {
    cityId,
    areaId,
  });
  return response.data;
};

// ---- TanStack Query hooks ----

export const useCities = () => {
  return useQuery<CityListResponse, Error>({
    queryKey: ['cities'],
    queryFn: fetchCities,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useAreasByCity = (cityId: string | null) => {
  return useQuery<AreaListResponse, Error>({
    queryKey: ['areas', cityId],
    queryFn: () => fetchAreasByCity(cityId!),
    enabled: !!cityId,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useWorkLocation = () => {
  return useQuery<WorkLocationResponse, Error>({
    queryKey: ['work-location'],
    queryFn: fetchWorkLocation,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};
