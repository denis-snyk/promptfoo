const passCounter = {};
export default class UnreliableProvider {
  id = () => 'UnreliableProvider';

  callApi = async (prompt, _context, _options) => {
    const maximumPasses = Number.parseInt(prompt, 10);
    if (!passCounter[prompt]) {
      passCounter[prompt] = 0;
    }
    if (passCounter[prompt] >= maximumPasses) {
      return {
        output: "FAIL",
      };
    } else {
        passCounter[prompt]++;
        return {
            output: "PASS",
        };
    }
  };
}