let obj = {
  str: [
    "test",
    [
      "nol",
      "satu",
      [
        "nol",
        "satu",
        "dua",
        { koda: [{ tech: { academy: "Koda Tech Academy" } }] },
      ],
    ],
  ],
};

console.log(obj.str[1][2][3].koda[0].tech["academy"]);
