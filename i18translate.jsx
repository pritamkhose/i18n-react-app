import translate from "translate-google";

console.log("Translating start...");

const tranObj = {
  a: 1,
  b: "1",
  c: "How are you?\nI'm nice.",
  d: [true, "true", "hi", { a: "hello", b: ["world"] }],
};

translate(tranObj, { to: "zh-cn", except: ["a"] })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.error(err);
  });

console.log("Translating end...");
