import { test, expect } from "@playwright/test";
import { PetApiClient } from "../../utils/PetApiClient";
import petData from "../../test-data/pets.json";

test.describe("Swagger Petstore API Flows", () => {
  test("TC1 - Create a new pet", async ({ request }) => {
    const petApi = new PetApiClient(request);
    const response = await petApi.createPet(petData.newPet);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(petData.newPet.id);
    expect(body.name).toBe(petData.newPet.name);
    expect(body.status).toBe(petData.newPet.status);
  });

  test("TC2 - Get random pet by ID and extract its name", async ({
    request,
  }) => {
    const petApi = new PetApiClient(request);
    await petApi.createPet(petData.newPet);

    const response = await petApi.getPetById(petData.newPet.id);
    expect(response.status()).toBe(200);

    const body = await response.json();
    console.log("Extracted Pet Name:", body.name);
    expect(body.name).toBe(petData.newPet.name);
  });

  test("TC3 - Get all pets names by status", async ({ request }) => {
    const petApi = new PetApiClient(request);
    const response = await petApi.getPetsByStatus(petData.searchStatus);

    expect(response.status()).toBe(200);

    const pets = await response.json();
    expect(pets.length).toBeGreaterThan(0);

    const petNames: string[] = [];
    for (const pet of pets) {
      petNames.push(pet.name);
    }

    console.log("Pet Names:", petNames);
  });
});
