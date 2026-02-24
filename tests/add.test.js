const sum = require('../src/add')

it('should return correct sum',() => {
    const result =sum(2, 5)
    expect(result).toBe(7)
})