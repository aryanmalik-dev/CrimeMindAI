import { request } from "./api";

export function fetchPrediction(personId) {
  return request(`/predict/offender/${personId}`);
}