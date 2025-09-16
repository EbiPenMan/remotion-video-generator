import { continueRender, delayRender, staticFile } from "remotion";

export const TheBoldFont = `TheBoldFont`;
export const RobotoBold = `RobotoBold`;

let loaded = false;

export const loadFont = async (): Promise<void> => {
  if (loaded) {
    return Promise.resolve();
  }

  const waitForFont = delayRender();

  loaded = true;

  const theBoldFont = new FontFace(
    TheBoldFont,
    `url('${staticFile("theboldfont.ttf")}') format('truetype')`,
  );

  const robotoBoldFont = new FontFace(
    RobotoBold,
    `url('${staticFile("Roboto-Bold.ttf")}') format('truetype')`,
  );

  const loadedFonts = await Promise.all([
    theBoldFont.load(),
    robotoBoldFont.load()
  ]);

  loadedFonts.forEach(font => {
    document.fonts.add(font);
  });

  continueRender(waitForFont);
};
