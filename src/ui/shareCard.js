// Generates a crisp Noir Obsidian & Gold shareable PNG Winner Card (1080x1350)
// Supports native Web Share API (direct WhatsApp sharing on mobile) + instant PNG download fallback!

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateAndShareWinnerCard(state, ranked, teamScores = null) {
  // A canvas does not wait for web fonts by itself
  try {
    await Promise.race([document.fonts.load('900 40px Rubik', 'شلتنا 10'), new Promise((r) => setTimeout(r, 1200))]);
  } catch {}
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Noir Obsidian radial backdrop
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, '#09090F');
  bg.addColorStop(0.5, '#13101B');
  bg.addColorStop(1, '#08080C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle crimson & gold glow blobs
  const glow1 = ctx.createRadialGradient(220, 220, 10, 220, 220, 420);
  glow1.addColorStop(0, 'rgba(225, 29, 72, 0.28)');
  glow1.addColorStop(1, 'rgba(225, 29, 72, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1080, 1350);

  const glow2 = ctx.createRadialGradient(860, 1080, 10, 860, 1080, 460);
  glow2.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
  glow2.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1080, 1350);

  // Outer card frame
  drawRoundRect(ctx, 56, 56, 968, 1238, 42);
  ctx.fillStyle = 'rgba(18, 19, 28, 0.88)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.direction = 'rtl';

  // Brand pill
  drawRoundRect(ctx, 370, 112, 340, 62, 31);
  ctx.fillStyle = 'rgba(225, 29, 72, 0.22)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FDA4AF';
  ctx.font = '800 30px Rubik, sans-serif';
  ctx.fillText('تحدي شلتنا أونلاين', 540, 153);

  const winner = ranked[0];
  let headline = 'زعيم الشلة لهذه الجلسة';
  let bigTitle = winner?.name || 'بطل الشلة';
  let subLine = `${winner?.score || 0} نقطة  •  ${state.history.length} جولات`;

  if (state.isVip && state.vipMode === 'compat') {
    const totalR = Math.max(1, state.history.length);
    const matchedR = state.history.filter((h) => h.compatMatched).length;
    const pct = Math.round((matchedR / totalR) * 100);
    headline = 'مقياس توافق الشريكين (VIP)';
    bigTitle = `${pct}% توافق!`;
    subLine = `تطابق في ${matchedR} من ${totalR} جولات`;
  } else if (state.isDaily && state.dailyResult) {
    headline = 'تحدي اليوم العالمي — شلتنا';
    bigTitle = `${state.dailyResult.correctCount} / ${state.dailyResult.total} صح`;
    subLine = `${winner?.score || 0} نقطة  •  سلسلة ${state.dailyResult.streak || 1} يوم`;
  } else if (state.gameMode === 'teams' && teamScores) {
    headline = 'بطل تحدي الفرق';
    if (teamScores.red > teamScores.gold) bigTitle = 'الفريق القرمزي';
    else if (teamScores.gold > teamScores.red) bigTitle = 'الفريق الذهبي';
    else bigTitle = 'تعادل تاريخي بين الفريقين!';
    subLine = `القرمزي ${teamScores.red}  VS  الذهبي ${teamScores.gold}`;
  } else if (state.gameMode === 'buzzer') {
    headline = 'بطل الجرس السريع';
  } else if (state.gameMode === 'survival') {
    headline = 'الناجي الأخير في طور البقاء';
  } else if (state.isMostLikely) {
    headline = 'بطل «مين فينا؟»';
  } else if (state.isKids) {
    headline = 'بطل مغامرة الأطفال';
  } else if (state.isEnglish) {
    headline = 'English Trivia Champion';
  }

  ctx.fillStyle = '#FBBF24';
  ctx.font = '700 36px Rubik, sans-serif';
  ctx.fillText(headline, 540, 260);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 78px Rubik, sans-serif';
  ctx.fillText(bigTitle.slice(0, 22), 540, 368);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '700 34px Rubik, sans-serif';
  ctx.fillText(subLine, 540, 440);

  // Leaderboard rows (up to top 5)
  const top = ranked.slice(0, 5);
  let y = 520;
  top.forEach((p, idx) => {
    drawRoundRect(ctx, 110, y, 860, 108, 22);
    ctx.fillStyle = idx === 0 ? 'rgba(245, 158, 11, 0.16)' : 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = idx === 0 ? 'rgba(251, 191, 36, 0.5)' : 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rank badge on right (RTL)
    ctx.fillStyle = idx === 0 ? '#FBBF24' : '#94A3B8';
    ctx.font = '900 36px Rubik, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`#${idx + 1}  ${p.name}`, 925, y + 66);

    // Score on left
    ctx.fillStyle = '#FBBF24';
    ctx.font = '800 36px Rubik, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${p.score} نقطة`, 155, y + 66);

    y += 126;
  });

  // MVP Highlights strip
  const fastest = [...ranked]
    .filter((p) => p.speedSamples > 0)
    .sort((a, b) => a.totalSpeedMs / a.speedSamples - b.totalSpeedMs / b.speedSamples)[0];
  const streakKing = [...ranked].sort((a, b) => (b.bestStreak || 0) - (a.bestStreak || 0))[0];
  if (fastest || streakKing) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 28px Rubik, sans-serif';
    const parts = [];
    if (fastest) parts.push(`⚡ البرق: ${fastest.name}`);
    if (streakKing && streakKing.bestStreak >= 2) parts.push(`🔥 السلسلة: ${streakKing.name} (${streakKing.bestStreak}×)`);
    if (parts.length) ctx.fillText(parts.join('   •   '), 540, 1175);
  }

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 26px Rubik, sans-serif';
  ctx.fillText('akanatry.github.io/nabd-game', 540, 1230);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return false;

  const file = new File([blob], 'shillatna-winner.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: 'نتيجة تحدي شلتنا',
        text: `${headline}: ${bigTitle} (${subLine})`,
        files: [file],
      });
      return 'shared';
    } catch {
      // User cancelled share or unsupported -> fallback to download
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'shillatna-winner.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return 'downloaded';
}
