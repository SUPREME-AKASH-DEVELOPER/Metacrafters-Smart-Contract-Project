const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GradingSystem", () => {
  let school;
  beforeEach(async () => {
    school = await ethers.deployContract("GradingSystem");
    await school.addStudent(1, "Asha");
  });

  it("adds a student once", async () => {
    expect(await school.studentCount()).to.equal(1);
    await expect(school.addStudent(1, "Ravi")).to.be.revertedWith("Student already exists");
    await expect(school.addStudent(0, "Ravi")).to.be.revertedWith("Student ID must be positive");
  });

  it("keeps grades from 0 to 100", async () => {
    await expect(school.addGrade(1, 100)).to.emit(school, "GradeAdded").withArgs(1, 100);
    await expect(school.addGrade(1, 101)).to.be.revertedWith("Grade must be between 0 and 100");
    await expect(school.addGrade(2, 50)).to.be.revertedWith("Student does not exist");
  });

  it("changes the first matching grade", async () => {
    for (const g of [40, 75, 40]) await school.addGrade(1, g);
    await school.updateGrade(1, 40, 60);
    const [, name, grades] = await school.getStudent(1);
    expect(name).to.equal("Asha");
    expect(grades.map(Number)).to.deep.equal([60, 75, 40]);
    await expect(school.updateGrade(1, 99, 60)).to.be.revertedWith("Old grade not found");
  });
});
