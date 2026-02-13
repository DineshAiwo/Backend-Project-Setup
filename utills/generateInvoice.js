const generatorInvoiceNo = (matches, prefix, index) => {
    if (matches) {
      const currentNumber = parseInt(matches[0], 10);
      const paddedNumberString = (currentNumber + 1 )
        .toString()
        .padStart(matches[0].length, '0');
      return `DM${prefix}${paddedNumberString}`;
    } else {
      return `DM${prefix}001`;
    }
  };
  
  module.exports = { generatorInvoiceNo };
  