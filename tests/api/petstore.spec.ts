import { test, expect } from "../../fixtures/testFixtures";
import petData from "../../test-data/pets.json";

test.describe("Swagger Petstore API Flows", () => {
  test("TC1 - Create a new pet", async ({ petApi }) => {
    const newPet = {
      ...petData.newPet,
      id: Date.now() * 10 + 1,
    };

    const response = await petApi.createPet(newPet);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(newPet.id);
    expect(body.name).toBe(newPet.name);
    expect(body.status).toBe(newPet.status);
  });

  test("TC2 - Get pet by ID and extract its name", async ({ petApi }) => {
    const newPet = {
      ...petData.newPet,
      id: Date.now() * 10 + 2,
    };

    const createResponse = await petApi.createPet(newPet);
    expect(createResponse.status()).toBe(200);

    const response = await petApi.getPetById(newPet.id);
    expect(response.status()).toBe(200);

    const body = await response.json();
    console.log("Extracted Pet Name:", body.name);
    expect(body.name).toBe(newPet.name);
  });

  test("TC3 - Get all pets names by status", async ({ petApi }) => {
    const response = await petApi.getPetsByStatus(petData.searchStatus);
    expect(response.status()).toBe(200);

    const pets = await response.json();
    expect(pets.length).toBeGreaterThan(0);
    expect(pets[0].status).toBe(petData.searchStatus);

    const petNames: string[] = [];
    for (const pet of pets) {
      if (pet.name) {
        petNames.push(pet.name);
      }
    }

    console.log("Pet Names:", petNames);
  });
});
