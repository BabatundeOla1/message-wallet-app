const request = require("supertest");
const app = require("../src/app"); 

describe("User API", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send({
        username: "babatunde",
        phoneNumber: "08012345678",
        password: "mypassword"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("username", "babatunde");
  });

  it("should fail login with wrong password", async () => {
    const res = await request(app)
      .post("/api/users/login")
      .send({
        phoneNumber: "08012345678",
        password: "wrongpass"
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe("Invalid phone number or password");
  });
});
