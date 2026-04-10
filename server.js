// Defines:
// array2d  must be an array of arrays. The arrays must be of the rows of the image. Each value is 0 - 1, -1 represents blank space. Array must be square in nature and even

const testArray = [
  [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
  [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
  [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, -1],
  [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, -1, -1],
  [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, -1, -1, -1],
  [0.5, 0.6, 0.7, 0.8, 0.9, 1, -1, -1, -1, -1],
  [0.6, 0.7, 0.8, 0.9, 1, -1, -1, -1, -1, -1],
  [0.7, 0.8, 0.9, 1, -1, -1, -1, -1, -1, -1],
  [0.8, 0.9, 1, -1, -1, -1, -1, -1, -1, -1],
  [0.9, 1, -1, -1, -1, -1, -1, -1, -1, -1]
];

const mix = (x, y, a) => x * (1 - a) + y * a;

const mixColor = (r1, g1, b1, r2, g2, b2, a) => {
  return [
    mix(r1, r2, a),
    mix(g1, g2, a),
    mix(b1, b2, a)
  ];
}

const colorGet = (value) => {
  return mixColor(62, 28, 235, 237, 178, 83, value);
}

const resetFg = "\x1b[39m";
const resetBg = "\x1b[49m";

function getFg(r, g, b) {
  return `\x1b[38;2;${r|0};${g|0};${b|0}m`;
}

function getBg(r, g, b) {
  return `\x1b[48;2;${r|0};${g|0};${b|0}m`;
}

function getCode(v1, v2) {
  let code1 = null;
  let code2 = null;
  let char = null;

  if (v1 == -1 && v2 == -1) {
    code1 = resetFg;
    code2 = resetBg;
    char = " ";
  } else if (v1 == -1) {
    code1 = resetBg;
    const [r, g, b] = colorGet(v2);
    code2 = getFg(r, g, b);
    char = "▄";
  } else if (v2 == -1) {
    const [r, g, b] = colorGet(v1);
    code1 = getFg(r, g, b);
    code2 = resetBg;
    char = "▀";
  } else {
    const [r1, g1, b1] = colorGet(v1);
    const [r2, g2, b2] = colorGet(v2);
    code1 = getFg(r1, g1, b1);
    code2 = getBg(r2, g2, b2);
    char = "▀";
  }
  return code1 + code2 + char;
}

function textureRender(array2d){
  let line = "";
  for (let i = 0; i < array2d.length; i += 2) {
    for (let j = 0; j < array2d[i].length; j++) {
      line += getCode(array2d[i][j], array2d[i + 1][j]);
    }
    line += resetFg + resetBg + "\n";
  }
  process.stdout.write(line + resetFg + resetBg);
}
textureRender(testArray);