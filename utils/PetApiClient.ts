import { APIRequestContext, APIResponse } from "@playwright/test";

export class PetApiClient {
  private readonly request: APIRequestContext;
  private readonly baseUrl = "https://petstore.swagger.io/v2";

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  private async logDetails(
    method: string,
    url: string,
    response: APIResponse,
    payload?: object,
  ) {
    console.log(`Method: ${method} | URL: ${url}`);

    if (payload) {
      console.log("Request Body:", JSON.stringify(payload));
    }
    console.log(`Status Code: ${response.status()}`);
    console.log("Response Body:", await response.text());
  }

  async createPet(petData: object) {
    const url = `${this.baseUrl}/pet`;
    const response = await this.request.post(url, { data: petData });
    await this.logDetails("POST", url, response, petData);
    return response;
  }

  async getPetById(petId: number) {
    const url = `${this.baseUrl}/pet/${petId}`;
    const response = await this.request.get(url);
    await this.logDetails("GET", url, response);
    return response;
  }

  async getPetsByStatus(status: string) {
    const url = `${this.baseUrl}/pet/findByStatus?status=${status}`;
    const response = await this.request.get(url);
    await this.logDetails("GET", url, response);
    return response;
  }
}
