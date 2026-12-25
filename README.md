# School grades on a contract

A small gradebook in Solidity, written to practise turning down bad input with a clear reason.

| Action | It says no when |
| --- | --- |
| `addStudent` | The ID is 0, or already taken |
| `addGrade` | There's no such student, or the grade is over 100 |
| `updateGrade` | The old grade isn't there to change |
| `getStudent` | There's no such student |

Every change is also announced as an event, so an app could follow along.

## Try it

```sh
npm install
npm test
```

Three tests run on your own machine, with no wallet. You can also paste `contracts/SchoolGradingSystem.sol` into [Remix](https://remix.ethereum.org).

## Worth knowing

This is an exercise, not something for a real school. Anyone can add or change a grade, and everything on a public chain can be read by anyone. A real one would limit who can write and keep names off the chain.

Made for the Metacrafters course on functions and errors.
