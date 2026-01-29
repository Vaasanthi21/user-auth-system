import request from "supertest";
import app from "../index.js";

describe("Auth API", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/auth/signup")
      .send({
        name: "TestUser",
        email: "test@example.com",
        age: 25,
        location: "India",
        password: "password123"
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("User registered successfully");
  });
});
