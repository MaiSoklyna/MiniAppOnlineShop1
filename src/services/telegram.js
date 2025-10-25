import WebApp from '@twa-dev/sdk';

export const tg = WebApp;

export const initTelegramApp = () => {
  tg.ready();
  tg.expand();

  // Set header color to match your theme
  tg.setHeaderColor('#ffffff');

  return {
    user: tg.initDataUnsafe?.user,
    platform: tg.platform,
    colorScheme: tg.colorScheme
  };
};

export const closeMiniApp = () => {
  tg.close();
};

export const showMainButton = (text, onClick) => {
  tg.MainButton.setText(text);
  tg.MainButton.show();
  tg.MainButton.onClick(onClick);
};

export const hideMainButton = () => {
  tg.MainButton.hide();
};
