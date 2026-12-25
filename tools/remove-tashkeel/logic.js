const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;

export function removeTashkeel(text, { tatweel = true, hamza = false, taa = false, yaa = false } = {}) {
  let s = text.replace(MARKS, '');
  if (tatweel) s = s.replace(/\u0640/g, '');
  if (hamza) s = s.replace(/[أإآٱ]/g, 'ا');
  if (taa) s = s.replace(/ة/g, 'ه');
  if (yaa) s = s.replace(/ى/g, 'ي');
  return s;
}
