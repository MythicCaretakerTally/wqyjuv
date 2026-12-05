// free signals: https://194-242-56-10.sslip.io/m/gh
import { InlineKeyboard } from 'grammy';

export function mainMenu() {
  return new InlineKeyboard()
    .text('Ver comandos', 'menu:help')
    .text('Sobre o projeto', 'menu:about')
    .row()
    .url('Conheça a RTCloud', 'https://rtcloud.com.br');
}
