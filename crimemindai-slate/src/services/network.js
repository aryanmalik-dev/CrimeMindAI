import { request } from "./api";

export function fetchOffenderNetwork(personId) {
  return request(`/network/offender/${personId}`);
}