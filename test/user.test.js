const request = require("supertest");
const app = require("../src/app"); 

describe("User Resgistration and Login API", () => {
  it("should register a new user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        userName: "babatunde",
        phoneNumber: "08012345678",
        password: "mypassword"
      });

    expect([201, 200]).toContain(response.statusCode); 
    expect(response.body.user).toHaveProperty("userName", "babatunde");
    expect(response.body.user).toHaveProperty("wallet");
    expect(response.body.user.wallet).toHaveProperty("accountNumber");
  });

  it("Create new user, and should fail when new user try to login with wrong password", async () => {
    //Create new user
    await request(app).post("/api/auth/register")
    .send({
      userName: "babatunde",
      phoneNumber: "08012345678",
      password: "mypassword"
    });
    
    //login new User with wrong password
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        phoneNumber: "08012345678",
        password: "wrongpass"
      });

    expect(response.statusCode).toBe(401);
    expect(response.body.error).toBe("Invalid phone number or password");
  });

  it("Create new user, and user should be able to login", async () => {
    await request(app).post("/api/auth/register")
    .send({
      userName: "babatunde",
      phoneNumber: "08012345678",
      password: "mypassword"
    });

    const response = await request(app)
    .post("/api/auth/login")
    .send({
      phoneNumber: "08012345678",
      password: "mypassword"
    });

    expect(response.statusCode).toBe(200);    
  });
});
