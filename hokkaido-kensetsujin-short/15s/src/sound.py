#!/usr/bin/env python3
"""北海道建設人 15秒ショートの効果音。素材はすべて VCSL（CC0・実録音）。
使い方: python3 mix.py <VCSLのフォルダ> <出力.wav>"""
import sys, glob, os, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfiltfilt, sosfilt, fftconvolve, stft, istft
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import pyloudnorm
from fractions import Fraction
SR, DUR = 48000, 15.0
N = int(SR*DUR); TAIL = SR*3
LIB = {os.path.basename(f)[:-4]: f for f in glob.glob(sys.argv[1]+'/**/*.wav', recursive=True)}
rng = np.random.default_rng(7)
db = lambda x: 10**(x/20)
def filt(x, kind, f, order=2): return sosfilt(butter(order, np.array(f)/(SR/2), kind, output='sos'), x, axis=0)
kw = lambda x: filt(filt(x, 'high', 120), 'high', 60, 1)

def load(name, pitch=1.0, width=.5, length=None, hp=None, lp=None, start=0.0, rev=False):
    """録音を読み、頭出し・音程・広がり・帯域を整え、聴感の大きさをそろえる"""
    x, sr = sf.read(LIB[name], always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    x = x[int(start*sr):]
    m = abs(x.mean(1)); on = 0 if start else int(np.argmax(m > m.max()*.06)); x = x[max(0, on-int(.0015*sr)):]
    fr = Fraction(SR/sr/pitch).limit_denominator(400)
    x = resample_poly(x, fr.numerator, fr.denominator, axis=0)
    mid, side = x.mean(1, keepdims=True), (x[:, :1]-x[:, 1:])/2
    x = np.hstack([mid+side*width, mid-side*width])           # モノラル再生でも痩せない広がりにする
    if hp: x = filt(x, 'high', hp)
    if lp: x = filt(x, 'low', lp)
    if length:
        n = min(len(x), int(length*SR)); x = x[:n].copy(); f = min(n, max(int(.02*SR), n//2)); x[-f:] *= np.cos(np.linspace(0, np.pi/2, f))[:, None]**2
    if rev: x = x[::-1].copy()
    e = np.sqrt(uniform_filter1d((kw(x)**2).mean(1), int(.03*SR)).max()+1e-12)
    x = x*np.sqrt((x**2).mean()/((x**2).mean(0)+1e-12))         # 録音の左右の偏りを直す（定位は pan で決める）
    return x/e*.1

def pan(x, p):
    a = (p+1)*np.pi/4; return x*np.array([np.cos(a), np.sin(a)])*np.sqrt(2)

dry = np.zeros((N+TAIL, 2)); hall = np.zeros_like(dry); room = np.zeros_like(dry); LOG = []
def put(x, t, g=0, p=0.0, h=-60, r=-60, tag='', at=0.0):
    """t=画と合わせる時刻, at=素材内の同期点(秒), g=音量dB, p=左右, h/r=大きな空間/小さな部屋の響き"""
    i = int(round((t-at)*SR)); x = pan(x, p)*db(g)
    if i < 0: x = x[-i:]; i = 0
    x = x[:len(dry)-i]
    dry[i:i+len(x)] += x; hall[i:i+len(x)] += x*db(h); room[i:i+len(x)] += x*db(r)
    if tag: LOG.append((t, tag))

_oc = {}
def smooth(x, k=1.7):
    """粒どうしの衝突など、突発的な「プツッ」を周囲の大きさまで下げる"""
    e = np.sqrt(uniform_filter1d((filt(x, 'high', 1200)**2).mean(1), int(.003*SR))+1e-12); r = uniform_filter1d(e, int(.12*SR))
    return x*uniform_filter1d(np.minimum(1, k*r/maximum_filter1d(e, int(.004*SR))), int(.003*SR))[:, None]
def air(dur, peak, f0, f1, f2, bw=.8, p0=0., p1=0., sharp=1.0, src='OceanDrum_Sus_1_Mid'):
    """実録音の粒の音を、動きの速さに合わせて削り出した風切り音。(波形, 同期点)"""
    if src not in _oc: _oc[src] = load(src, width=.7)
    s = _oc[src]; n = int(dur*SR); o = int(rng.integers(SR, len(s)-n-SR)); x = smooth(smooth(s[o:o+n]))
    t = np.linspace(0, 1, n); pk = peak
    env = np.where(t < pk, (np.clip(t/pk, 0, 1))**(2.2*sharp), (np.clip((1-t)/(1-pk), 0, 1))**(2.0*sharp))
    f, tt, Z = stft(x.T, SR, nperseg=1024, noverlap=768); u = np.clip(tt/dur, 0, 1)
    tilt = (np.clip(f, 200, 12000)/1000)**.55; fc = np.where(u < pk, f0*(f1/f0)**(u/pk), f1*(f2/f1)**((u-pk)/(1-pk)))
    G = np.exp(-.5*((np.log2(np.maximum(f, 20))[:, None]-np.log2(fc)[None])/bw)**2)
    _, y = istft(Z*G*tilt[:, None], SR, nperseg=1024, noverlap=768); y = y.T[:n]; y = np.pad(y, ((0, n-len(y)), (0, 0)))
    y = smooth(smooth(y, 1.4), 1.4); y *= env[:, None]; a = (np.linspace(p0, p1, n)+1)*np.pi/4; y = y*np.c_[np.cos(a), np.sin(a)]*np.sqrt(2)
    e = np.sqrt(uniform_filter1d((kw(y)**2).mean(1), int(.03*SR)).max()+1e-12)
    return y/e*.1, pk*dur
def whoosh(t, dur, g, f=(300, 1800, 500), p=(0, 0), peak=.5, h=-16, tag='', bw=.8, sharp=1.0):
    y, at = air(dur, peak, *f, bw=bw, p0=p[0], p1=p[1], sharp=sharp); put(y, t, g+4, 0, h=h, r=-20, tag=tag, at=at)
pX = lambda px: (px-540)/540*.6

# ---------- 音の部品 ----------
def steel(t, g, p=0, big=0., h=-9, tag='', k=0):      # 鉄：ブレーキドラムのハンマー打ち＋金床
    put(load('BrakeDrum1_Hammer_v3_rr1_Mid' if big else ['BrakeDrum1_Hammer_v2_rr1_Mid', 'BrakeDrum2_Hammer1_v2_rr1_Mid', 'BrakeDrum1_YarnM_v3_rr1_Mid', 'BrakeDrum2_Hammer3_v2_rr1_Mid'][k % 4], width=.4), t, g, p, h=h, r=-16, tag=tag)
    put(load('Anvil_Hit2_v3_rr1_Mid', .794, width=.35, lp=9000), t, g-8, p, h=h, r=-18)
    if big: put(load('BrakeDrum1_Hammer_v3_rr1_Mid', .5, width=.5, length=1.4), t, g-3+big, p*.5, h=h+2)
def low(t, g, tag='', deep=True):                 # 重み：大太鼓＋カホン（小さなスピーカーでも残る中域つき）
    if deep: put(load('BDrumNew_hit_v5_rr1_Sum', width=.6, length=1.1), t, g-8, 0, h=-14, tag=tag)
    put(load('Cajon_hit3_f_rr1', width=.5, length=.5), t, g-3, 0, h=-18); put(load('Cajon_hit1_f_rr1', width=.5), t, g-7, 0, h=-14, r=-14)
def wood(t, g, p=0, k=0, h=-20, tag='', pitch=1.0): # 木：木片の打ち音
    put(load(['wood_click_f_rr1', 'wood_click_f_rr2', 'wood_click2_mp', 'wood_click3_vl2'][k % 4], pitch, width=.4), t, g, p, h=h, r=-10, tag=tag)
def helmet(t, g, p=0, pitch=1.0, tag='', h=-20, k=0):    # ヘルメット：中空で丸い「コン」。k で素材を替える
    g += 2
    put(load(['LogDrumHi_MedM_v3_rr1_Sum', 'LogDrumHi_MedM_v2_rr1_Sum'][k % 2], 2.9*pitch, length=.055, width=.4), t, g-3, p, h=h, r=-8, tag=tag)
    put(load(['Cajon_hit1_mp_rr1', 'Cajon_hit1_mp_rr2', 'Cajon_hit2_mp_rr1'][k % 3], 1.9*pitch, length=.09, width=.4, hp=250), t, g-1, p, h=h, r=-9)
    put(load(['wood_click2_mp', 'wood_click_mp'][k % 2], .72*pitch, length=.07, width=.4, lp=8000), t, g-4, p, h=h, r=-10)
def tick(t, g, p=0, pitch=1.0, tag=''): put(load('Claves2_Hit_v2_rr1_Mid', pitch, length=.07, lp=8000), t, g, p, h=-18, r=-12, tag=tag)
SEMI = {'C3': ('sus_C3_r01_main', 1), 'G3': ('sus_F#3_r01_main', 2**(1/12)), 'C4': ('sus_C4_r01_main', 1), 'D4': ('sus_D4_r01_main', 1), 'E4': ('sus_E4_r01_main', 1),
        'G4': ('sus_F#4_r01_main', 2**(1/12)), 'C5': ('sus_C5_r01_main', 1), 'D5': ('sus_C5_r01_main', 2**(2/12)), 'E5': ('sus_E5_r01_main', 1), 'G5': ('sus_F#5_r01_main', 2**(1/12))}
def chime(t, notes, g, length=2.2, spread=.035, tag='', h=-7):   # ハンドチャイム：鉄の響き（ド）と同じ調
    for i, n in enumerate(notes):
        s, r = SEMI[n]; y = load(s, r, width=.7, length=length, lp=5500); y = y*np.exp(-np.arange(len(y))/SR/(length*.36))[:, None]; put(y, t+i*spread, g-i*1.0-5, (-.35, .3, -.1, .4)[i % 4], h=h, tag=tag if i == 0 else '')

# ---------- 1. 問い 0–1.5 ----------
steel(.03, -1, -.1, big=1, h=-5, tag='鉄を打つ一音'); low(.03, -4)
amb = load('OceanDrum_Sus_2_Mid', .6, width=1., length=3.4, lp=900, hp=120); e = np.interp(np.arange(len(amb))/SR, [0, .5, 1.35, 1.6, 3.0, 3.4], [0, 1, 1, .12, .05, 0]); amb = smooth(amb); put(amb*e[:, None], 0, -21, h=-12)
b = load('BrakeDrum1_Bowed_rr2_Mid', 1, width=.6, start=.35); n = int(1.45*SR); hf = np.sqrt(uniform_filter1d((filt(b, 'high', 2500)**2).mean(1), int(.004*SR))+1e-12)
o = min(range(0, max(1, len(b)-n-SR), 2400), key=lambda i: hf[i:i+n].max()/np.median(hf[i:i+n])/(abs(b[i:i+n]).max()+.02)**.3); b = b[o:o+n]; hf = hf[o:o+n]
b = b*uniform_filter1d(np.minimum(1, 2.2*np.median(hf)/hf), int(.004*SR))[:, None]; b = b/np.sqrt((b**2).mean())*.07; q = np.linspace(-.75, .75, n); a = (q+1)*np.pi/4
put(b*np.c_[np.cos(a), np.sin(a)]*np.sqrt(2)*np.sin(np.linspace(0, np.pi, n))[:, None]**1.2, .1, -17, h=-6, tag='光が走る'); whoosh(.78, 1.35, -12, (500, 2600, 1200), (-.8, .8), .52, h=-12, bw=.6)
# ---------- 2. 骨組みが「人」に 1.55–3 ----------
c = load('susCymb1_cresc_1.5s', 1, width=.7, length=None, hp=350, lp=7000)[:int(1.4*SR)]; c = c[-int(.62*SR):]*np.linspace(0, 1, int(.62*SR))[:, None]**2.4; c[-240:] *= np.linspace(1, 0, 240)[:, None]; put(c, 1.70, -10, h=-20, at=.62, tag='吸い込み')
POP = [1.55, 1.98+.13, 2.31, 2.21, 2.0, 2.41]; D = [.42]+[.3]*5; HIT = [p+.36*d for p, d in zip(POP, D)]
low(HIT[0], -2); wood(HIT[0], -3, pX(190), 0, h=-9, pitch=.75, tag='1人目'); steel(HIT[0], -4, pX(190), h=-6)
for j, i in enumerate([4, 1, 3, 2]):
    p = pX([190, 450, 822, 220, 540, 860][i]); g = -6+j*.8
    steel(HIT[i], g-1, p, h=-10, tag=f'{j+2}人目', k=j); wood(HIT[i], g-1, p, j, pitch=.8+.06*j); put(load('Cajon_hit1_f_rr2', 1+.05*j, width=.4), HIT[i], g-3, p, r=-14)
steel(HIT[5], 0, pX(860), big=1, h=-4, tag='6人目'); low(HIT[5], -1); wood(HIT[5], -4, pX(860), 1, pitch=.9)
# ---------- 3. 建設業の人 3–5 ----------
whoosh(3.29, .75, -9, (400, 3800, 1500), (0, 0), .42, bw=1.25, tag='白へ', h=-14)
for i in range(6):
    p = pX(212+(i % 3)*312); helmet(3.6+i*.05+.115+[0, .006, -.005, .008, -.004, .004][i], [-5, -12, -9, -13, -10, -3][i], p, [1, 1.12, .94, 1.06, .9, .86][i], tag=f'ヘルメット{i+1}', k=i)
y, at = air(.34, .55, 500, 1500, 1900, p0=-.3, p1=.3); put(y, 4.55, -19, 0, r=-10, at=at)   # 跳ぶ気配
L = 4.75                                              # 6人が跳ねて着地：職種ごとの素材で一巡り
wood(L, -5, pX(212), 0, tag='大工'); steel(L+.07, -7, pX(524), h=-14, tag='鉄骨'); put(load('Anvil_Hit1_v3_rr1_Mid', .63, length=.5, lp=8000), L+.14, -9, pX(836), h=-12, tag='重機')
put(load('Cajon_hit1_f_rr1', 1.1, width=.4), L+.21, -6, pX(212), r=-10, tag='土木'); y, at = air(.16, .35, 900, 2400, 1500); put(y, L+.28, -8, pX(524), r=-10, at=at, tag='塗装'); put(load('triangle1_hit_mp_muted2', .5, length=.45), L+.35, -10, pX(836), h=-12, tag='電気')
# ---------- 4. 会いに行く 5.15–6.25 ----------
whoosh(5.36, .6, -8, (180, 1000, 420), (0, 0), .5, bw=1.0, tag='黒へ', h=-14)
for i in range(6): helmet(5.31+i*.035+.115, -15, [-.3, -.4, 0, -.5, -.2, -.1][i], 1.35+.07*i, tag='' if i else '地図に人')
tick(5.80, -9, -.25, 1.0, tag='ピントが合う'); tick(5.875, -8, -.25, 1.26); whoosh(6.47, .95, -8, (140, 1500, 3200), (-.2, .1), .7, bw=1.2, tag='寄る', h=-12)
# ---------- 5. 話を聞く 6.25–8.15 ----------
for i in range(3): put(load('Cajon_hit1_mp_rr1', .9+.12*i, width=.4), 6.62+.08*i, -11+i, .15+.15*i, r=-10, h=-22, tag='' if i else '街が建つ')
helmet(6.62, -13, -.3, .8)
chime(6.86, ['C4', 'G4'], -10, 1.7, .09, tag='言葉'); put(load('BrakeDrum1_YarnM_v1_rr1_Mid', width=.7, length=1.2), 6.86, -14, .1, h=-6); [tick(6.85+.08*k, -23+(k % 3), .2+.04*k, .8+.04*k) for k in range(7)]
whoosh(8.2, .42, -12, (900, 1500, 400), (0, -.2), .45, tag='しまう')
# ---------- 6. 届ける 8.15–9.3 ----------
for i in range(3):
    x = 8.25+i*.1+.144; p = -.4+.4*i; put(load(['slapstick_rr1', 'slapstick_rr2', 'slapstick_rr3'][i], .62, length=.12, lp=3800, width=.4), x, -9, p, r=-8, tag=f'カード{i+1}')
    put(load('Cajon_hit1_mp_rr2', 1.1, width=.4, length=.2), x, -10, p, r=-10); y, at = air(.2, .6, 700, 2200, 1500); put(y, x, -15, p, at=at)
put(load('Ratchet2_Crank_v1_rr1_Mid', .8, length=.03, lp=9000), 8.752, -7, 0, r=-8, tag='シャッター'); wood(8.754, -9, 0, 1, pitch=1.3); put(load('Ratchet1_Crank_rr1_Mid', .7, length=.045, lp=8000), 8.815, -7, 0, r=-8); wood(8.817, -10, 0, 0, pitch=1.05)
whoosh(9.43, .5, -12, (900, 4500, 6000), (0, 0), .7, bw=1.0, tag='カードが飛ぶ', h=-14)
# ---------- 7. 人→入 9.3–11.75 ----------
put(load('Cajon_hit3_mp_rr1', 1, length=.4), 9.56, -4, -.2, r=-14, tag='人が立つ'); wood(9.56, -6, -.2, 0, pitch=.7); put(load('Cajon_hit1_mp_rr1', .85), 9.56, -11, -.2, r=-12); chime(9.62, ['D4', 'G4'], -14, 1.3, .05)
whoosh(10.74, .34, -12, (700, 3200, 900), (-.5, 0), .5, bw=.7, tag='裏返る')
wood(10.82, -1, -.25, 0, h=-10, pitch=.7, tag='入'); low(10.82, -4, deep=False); steel(10.82, -7, -.25, h=-8); chime(10.84, ['C4', 'G4', 'C5'], -13, 1.3, .03)
# ---------- 8. 名前 11.75–15 ----------
whoosh(11.96, .85, -6, (110, 900, 2600), (-.2, 0), .55, bw=1.35, tag='黒へ', h=-12)
for i in range(5): x = 12.05+.05*i; put(load('Cajon_hit1_f_rr1' if i % 2 else 'Cajon_hit1_f_rr2', .8+.05*i, width=.4), x, -9+i*.6, -.4+.2*i, r=-12, h=-16, tag='' if i else '文字が積み上がる'); wood(x, -13+i*.6, -.4+.2*i, i, pitch=.8)
steel(12.33, 0, .15, big=2, h=-3, tag='名前がそろう'); put(load('BrakeDrum2_Hammer3_v3_rr1_Mid', width=.7, lp=9000), 12.33, -10, -.2, h=-4); low(12.33, 0); chime(12.34, ['C3', 'G3', 'C4', 'E4'], -5, 2.6, .012, h=-5); put(load('susCymb1_hit_mp1', 1, width=.8, length=2.2, hp=300, lp=6000), 12.33, -17, 0, h=-10)
helmet(13.57, -7, .35, .85, tag='ヘルメット', h=-12); put(load('Cajon_hit1_mp_rr1', 1.2, length=.2), 13.57, -13, .35, r=-10)
y, at = air(.42, .5, 500, 1300, 700, p0=.2, p1=.5); put(y, 14.05, -11, 0, r=-10, at=at, tag='お辞儀'); chime(14.17, ['C5', 'E5'], -12, .8, .07, h=-8); y, at = air(.36, .5, 600, 1500, 800, p0=.5, p1=.2); put(y, 14.49, -15, 0, r=-10, at=at)

# ---------- 空間（鉄骨の中のような大きな響き／小さな部屋） ----------
def ir(t60, pre, bright, seed):
    r = np.random.default_rng(seed); n = int((t60*1.3+pre)*SR); t = np.arange(n)/SR; out = np.zeros((n, 2))
    for lo, hi, k in [(120, 500, 1.1), (500, 2000, 1.), (2000, 5000, .65), (5000, 11000, .4*bright)]:
        out += filt(r.standard_normal((n, 2)), 'band', [lo, hi])*(10**(-3*t/(t60*k)))[:, None]*(1 if hi < 5000 else .6*bright)
    out *= np.clip(t/.012, 0, 1)[:, None]
    for _ in range(14): j = int(r.uniform(.004, .07)*SR); out[j] += r.normal(0, 2.2, 2)*np.exp(-j/SR/.04)
    out = np.vstack([np.zeros((int(pre*SR), 2)), out]); return out/np.sqrt((out**2).sum(0).mean())
conv = lambda x, h: np.stack([fftconvolve(x[:, c], h[:, c])[:len(x)] for c in (0, 1)], 1)
wet = conv(hall, ir(1.7, .018, .8, 3))+conv(room, ir(.38, .004, .7, 4)); wet = filt(wet, 'high', 170)
x = dry+wet
# ---------- 仕上げ ----------
x = filt(x, 'high', 32); x = x+filt(x, 'high', 5500, 1)*.45
lo = filt(x, 'low', 130, 2); mono = lo.mean(1, keepdims=True); x = x-lo+mono          # 低音は中央へ
lv = np.sqrt(uniform_filter1d((x**2).mean(1), int(.012*SR))+1e-12); gr = np.minimum(1, (lv/db(-17))**(-.35)); x *= uniform_filter1d(gr, int(.02*SR))[:, None]
x = x[:N]; f = int(.32*SR); x[-f:] *= np.cos(np.linspace(0, np.pi/2, f))[:, None]
TARGET, CEIL = -17.0, -2.2; meter = pyloudnorm.Meter(SR)
def limit(y):                                             # 柔らかい飽和→トゥルーピーク制限
    y = np.where(abs(y) > .5, np.sign(y)*(.5+.42*np.tanh((abs(y)-.5)/.42)), y); up = resample_poly(y, 4, 1, axis=0); pk = maximum_filter1d(abs(up).max(1), 4*int(.004*SR)).reshape(-1, 4).max(1)
    g = np.minimum(1, db(CEIL)/np.maximum(pk, 1e-9)); return y*uniform_filter1d(g, int(.0025*SR))[:, None], g.min()
g = 0.
for _ in range(6): y, red = limit(x*db(g)); g += TARGET-meter.integrated_loudness(y)
y, red = limit(x*db(g)); sf.write(sys.argv[2], y, SR, subtype='PCM_24')
w = np.where(abs(x*db(g)).max(1) > .9)[0]/SR; print('山が高い時刻', sorted(set(np.round(w, 1).tolist())), '最大', round(20*np.log10(abs(x*db(g)).max()), 1)); print(f'LUFS {meter.integrated_loudness(y):.1f}  TP {20*np.log10(abs(resample_poly(y,4,1,axis=0)).max()):.2f} dB  最大リミット {20*np.log10(red):.1f} dB')
with open(os.path.splitext(sys.argv[2])[0]+'_cues.txt', 'w') as fo: fo.writelines(f'{t:.3f}\t{n}\n' for t, n in sorted(LOG))
