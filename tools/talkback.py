# Drives TalkBack on the emulator and puts one picture per step on a sheet in test-results/. Needs Python with Pillow.
# `adb shell input` goes past TalkBack; the emulator's own screen touch does not. Turn TalkBack on first (skill test-on-phone).
# python tools/talkback.py <sheet> <step>...  n next | t double tap | p<x>,<y> touch and hold | w<s> wait | h home screen of the app afresh
import subprocess as sp, sys, time, io, shutil
from PIL import Image
ADB=shutil.which('adb'); A=[ADB,'-s','emulator-5554']
def ev(x,y,b): return sp.Popen(A+['emu','event','mouse',str(x),str(y),'0',str(b)],stdout=sp.DEVNULL)
def play(seq):
    t0=time.perf_counter(); ps=[]
    for at,x,y,b in seq:
        while time.perf_counter()-t0<at: time.sleep(.002)
        ps.append(ev(x,y,b))
    for p in ps: p.wait()
def shell(c): return sp.run(A+['shell',c],capture_output=True).stdout
ims=[]
for s in sys.argv[2:]:
    if s=='n': play([(i*.06,250+i*100,1300,1) for i in range(7)]+[(.45,860,1300,0)]); time.sleep(1)
    elif s=='t': play([(0,540,1300,1),(.06,540,1300,0),(.16,540,1300,1),(.22,540,1300,0)]); time.sleep(3)
    elif s[0]=='p':
        x,y=map(int,s[1:].split(',')); play([(0,x,y,1)]+[(.4+i*.15,x+(i%2)*12,y,1) for i in range(6)]+[(1.5,x,y,0)]); time.sleep(1)
    elif s=='h': shell('am force-stop io.github.masumon.mentalhealth3d; monkey -p io.github.masumon.mentalhealth3d -c android.intent.category.LAUNCHER 1'); time.sleep(8)
    elif s[0]=='w': time.sleep(float(s[1:]))
    ims.append(Image.open(io.BytesIO(sp.run(A+['exec-out','screencap','-p'],capture_output=True).stdout)).convert('RGB').resize((270,600)))
c=6; S=Image.new('RGB',(c*276,((len(ims)-1)//c+1)*606),'white')
for i,x in enumerate(ims): S.paste(x,((i%c)*276,(i//c)*606))
S.save(f'test-results/{sys.argv[1]}.png'); print('done',len(ims))
