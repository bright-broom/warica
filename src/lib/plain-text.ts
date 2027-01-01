/*
 * 共有リンクやみんなで記録の名前は、リンクを知る人なら画面を通さずに何でも書ける。
 * 改行で偽の送金の行を足したり、文字の向きを変えて金額や相手を読み違えさせたりできないようにする。
 * 向きの目印（U+200E・U+200F）と、絵文字やペルシア語などで使うつなぎの文字は、ふつうの文に要るので残す。
 */
const BREAKS = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g;
const DIRECTION_OVERRIDES = /[\u202a-\u202e\u2066-\u2069]/g;
export const plainText = (text: string): string =>
  text.replace(DIRECTION_OVERRIDES, '').replace(BREAKS, ' ');
