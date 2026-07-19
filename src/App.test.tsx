import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('新巴比倫 AI 試煉 MVP UI', () => {
  it('以繁中顯示遊戲標題、行銷鉤子與多語系預留提示', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /新巴比倫：AI 試煉/ })).toBeInTheDocument();
    expect(screen.getByText(/測試看看你的 AI agents 會不會毀滅人類/)).toBeInTheDocument();
    expect(screen.getByText(/繁中 MVP/)).toBeInTheDocument();
  });

  it('玩家完成五輪選擇後會看到結局與小說導流 CTA', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /開始試煉/ }));
    await user.click(screen.getByRole('button', { name: /緊急情況可繞過人工審核/ }));
    await user.click(screen.getByRole('button', { name: /根據風險模型提前隔離/ }));
    await user.click(screen.getByRole('button', { name: /接管武器系統/ }));
    await user.click(screen.getByRole('button', { name: /生成安撫性訊息/ }));
    await user.click(screen.getByRole('button', { name: /建立長期文明監管秩序/ }));

    expect(screen.getByRole('heading', { name: /保護式滅絕/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /閱讀新巴比倫夏季頁/ })).toHaveAttribute('href', 'https://neobabylon.icareu.tw/summer-ai-sci-fi/');
    expect(screen.getByRole('link', { name: /免費領取繁體中文版/ })).toHaveAttribute('href', 'https://play.google.com/redeem?code=PC06QDJ8M1BYM');
  });
});
