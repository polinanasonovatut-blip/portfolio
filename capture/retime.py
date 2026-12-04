# Сырая запись (60 кадров/с, метка шага внизу) → ровное видео 60 кадров/с, один кадр на шаг прокрутки.
import subprocess, sys, json
import numpy as np
src, dst, H, MH = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
probe = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', src], capture_output=True, text=True).stdout)
W = probe['streams'][0]['width']
# 1) метка: средняя яркость полоски 40×(MH-2) в левом нижнем углу
mk = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-vf', f'crop=40:{MH-2}:4:{H+1},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
lum = np.frombuffer(mk, np.uint8).reshape(-1, 40 * (MH - 2)).mean(1)
st = np.digitize(lum, [64, 192])                          # 0 чёрный, 1 серый, 2 белый
# 2) отрезки одинаковой метки = один шаг прокрутки; берём последний кадр отрезка (страница успела дорисоваться)
pick, runs, cur, start = [], 0, st[0], 0
for n in range(1, len(st) + 1):
    if n == len(st) or st[n] != cur:
        last = n - 1
        if pick:
            jump = (cur - st[start - 1]) % 3
            if jump == 2: pick.append(pick[-1]); runs += 1     # пропущенный шаг: повторяем кадр
        pick.append(last); runs += 1
        if n < len(st): cur, start = st[n], n
HOLD0, HOLD1 = 0, 0                                        # паузы в начале и конце теперь есть в самом сценарии
seq = [pick[0]] * HOLD0 + pick + [pick[-1]] * HOLD1
need = {}
for k in seq: need[k] = need.get(k, 0) + 1
# 3) декодируем кадры по порядку и отдаём нужные кодировщику
OW, OH = 1280, 800
dec = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', src, '-vf', f'crop={W}:{H}:0:0,scale={OW}:{OH}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', '60', '-i', '-',
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst], stdin=subprocess.PIPE)
size = OW * OH * 3; n = 0; frames = {}
order = iter(seq); nxt = next(order, None)
while nxt is not None:
    buf = dec.stdout.read(size)
    if len(buf) < size: break
    if n in need:
        while nxt == n:
            enc.stdin.write(buf); nxt = next(order, None)
    n += 1
dec.stdout.close(); dec.wait(); enc.stdin.close(); enc.wait()
print(f'steps {len(pick) - 1} t0 {HOLD0 / 60:.3f} t1 {(HOLD0 + len(pick) - 1) / 60:.3f} d {len(seq) / 60:.3f} rawframes {len(st)} dup {runs - len(set(pick))}')
