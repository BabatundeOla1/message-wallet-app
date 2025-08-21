const request = require("supertest");
const app = require("../src/app"); 

describe("User Resgistration and Login API", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        userName: "babatunde",
        phoneNumber: "08012345678",
        password: "mypassword"
      });

    expect([201, 200]).toContain(res.statusCode); 
    expect(res.body.user).toHaveProperty("userName", "babatunde");
    expect(res.body.user).toHaveProperty("wallet");
    expect(res.body.user.wallet).toHaveProperty("accountNumber");
  });

  it("Create new user, and should fail when new user try to login with wrong password", async () => {
    //Create new user
    await request(app).post("/api/auth/register")
    .send({
      userName: "babatunde",
      phoneNumber: "08012345678",
      password: "mypassword"
    });
    
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        phoneNumber: "08012345678",
        password: "wrongpass"
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe("Invalid phone number or password");
  });
});
