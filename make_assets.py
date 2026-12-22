# Regenerates every PNG in img/ and photos/ (needs: pip install pillow)
from PIL import Image,ImageDraw
import math,random
K='#4b2340';W='#fffafc';PK='#ff8fb8';LP='#ffc9de';DP='#d9568a';G='#6fcf6f';Y='#ffd75e';B='#8cc4ff';R='#f2365f'
def new(w,h):
    i=Image.new('RGBA',(w,h),(0,0,0,0));return i,ImageDraw.Draw(i)
def box(d,x,y,w,h,f):d.rectangle([x,y,x+w-1,y+h-1],fill=K);(w>2 and h>2) and d.rectangle([x+1,y+1,x+w-2,y+h-2],fill=f)
def spr(d,x,y,rows,pal):
    for j,r in enumerate(rows):
        for i,c in enumerate(r):
            if c in pal:d.point((x+i,y+j),fill=pal[c])
HEART=['.KK.KK.','KRRKRRK','KRWRRRK','KRRRRRK','.KRRRK.','..KRK..','...K...']
def heart(d,x,y):spr(d,x,y,HEART,{'K':K,'R':R,'W':W})
def icon(n,fn):
    i,d=new(16,16);fn(d);i.save(f'img/{n}.png')
def letters(d):
    box(d,1,3,14,10,W)
    for k in range(6):d.point((2+k,4+k),fill=K);d.point((13-k,4+k),fill=K)
    heart(d,4,6) if False else spr(d,5,7,['.K.K.','KRKRK','KRRRK','.KRK.','..K..'],{'K':K,'R':R})
def music(d):
    d.ellipse([0,0,15,15],fill=K);d.ellipse([1,1,14,14],fill=PK);d.ellipse([4,4,11,11],fill=LP);d.ellipse([6,6,9,9],fill=K);d.ellipse([7,7,8,8],fill=W);d.line([(3,3),(5,2)],fill=W)
def album(d):
    box(d,0,2,16,12,W);box(d,2,4,12,8,B);d.rectangle([3,9,12,11],fill=G);d.rectangle([3,8,7,8],fill=G);d.rectangle([10,5,11,6],fill=Y);d.rectangle([5,5,6,5],fill=W)
def diary(d):
    box(d,2,0,12,16,PK);d.rectangle([3,1,5,14],fill=DP);d.rectangle([6,4,12,4],fill=W);d.rectangle([6,7,12,7],fill=W);d.rectangle([6,10,10,10],fill=W);d.point((12,13),fill=R)
def gift(d):
    box(d,2,7,12,9,'#ff6b8b');box(d,1,4,14,4,'#ff9db3');d.rectangle([7,4,8,15],fill=Y);d.rectangle([5,2,7,3],fill=Y);d.rectangle([9,2,11,3],fill=Y);d.point((8,3),fill=K)
def reasons(d):
    spr(d,2,1,['..KK...KK..','.KRRK.KRRK.','KRWRRKRRRRK','KRWRRRRRRRK','KRRRRRRRRRK','.KRRRRRRRK.','..KRRRRRK..','...KRRRK...','....KRK....','.....K.....'],{'K':K,'R':R,'W':W})
    d.point((13,2),fill=Y);d.point((14,3),fill=Y);d.point((13,4),fill=Y);d.point((12,3),fill=Y)
def manor(d):
    d.polygon([(8,0),(0,7),(15,7)],fill=K);d.polygon([(8,2),(3,6),(13,6)],fill=DP);box(d,2,7,12,8,W);box(d,6,10,4,5,PK);box(d,3,9,2,2,B);box(d,11,9,2,2,B);d.rectangle([12,1,13,4],fill=K)
for n,f in [('letters',letters),('music',music),('album',album),('diary',diary),('gift',gift),('reasons',reasons),('manor',manor)]:icon(n,f)
i,d=new(16,16);heart(d,4,5);i.save('img/heart.png')
i,d=new(7,6);spr(d,0,0,HEART[:6],{'K':K,'R':PK,'W':W});i.save('img/heart-s.png')
BF=[['K.....K','KKK.KKK','KPKKKPK','KPPKPPK','.KPKPK.','..KKK..','.K...K.'],['.......','K.....K','KKK.KKK','KPPKPPK','.KPKPK.','..KKK..','.K...K.']]
i,d=new(18,7);[spr(d,k*9+1,0,BF[k],{'K':K,'P':LP}) for k in range(2)];i.save('img/butterfly.png')
# wallpaper 320x180
random.seed(7);W_,H_=320,180;wp=Image.new('RGB',(W_,H_));d=ImageDraw.Draw(wp)
sky=['#ffb8d6','#ffc4dc','#ffd0e3','#ffdbe9','#ffe5ef','#ffeef5','#fff4f8','#fffafc']
d.rectangle([0,0,W_,H_],fill=sky[-1])
for b,c in enumerate(sky):d.rectangle([0,b*14,W_,b*14+13],fill=c)
for y in range(0,112):
    for x in range(W_):
        if (x+y)%2==0 and y%14>=12 and y<110:d.point((x,y),fill=sky[min(7,y//14+1)])
def cloud(cx,cy,s,c,sh):
    for dx,dy,r in [(0,0,10),(11,3,8),(-11,3,8),(20,6,6),(-20,6,6)]:
        d.ellipse([cx+dx*s-r*s,cy+dy*s-r*s,cx+dx*s+r*s,cy+dy*s+r*s],fill=c)
    d.rectangle([cx-26*s,cy+6*s,cx+26*s,cy+11*s],fill=c)
for cx,cy,s in [(50,30,1.3),(190,22,1),(280,46,1.5),(120,60,.8)]:cloud(cx,cy+2,s,'#f59bbf',0);cloud(cx,cy,s,'#ffb3d1',0);cloud(cx,cy-2,s*.85,'#ffe1ec',0)
for k,(base,amp,ph,top,body) in enumerate([(108,14,0.5,'#b7e6a0','#8fd17a'),(128,12,2.0,'#8fd17a','#6fbf62'),(150,10,4.0,'#6fbf62','#4fa850')]):
    for x in range(W_):
        y=int(base+amp*math.sin(x/38+ph)+6*math.sin(x/13+ph));d.rectangle([x,y,x,H_],fill=body);d.point((x,y),fill=top);d.point((x,y+1),fill=top)
        if random.random()<.06:d.point((x,random.randint(y+3,H_-1)),fill=top)
    for _ in range(26):
        x=random.randint(0,W_-1);y=int(base+amp*math.sin(x/38+ph)+6*math.sin(x/13+ph))+random.randint(4,12)
        if y<H_-14:d.point((x,y),fill=random.choice([W,Y,'#ff8fb8']));d.point((x,y+1),fill='#3f8f45')
    if k<2:
        for tx in [30+k*90,170+k*50,270-k*60]:
            ty=int(base+amp*math.sin(tx/38+ph)+6*math.sin(tx/13+ph));d.rectangle([tx,ty-9,tx+1,ty+1],fill='#7a4a3a');d.ellipse([tx-5,ty-19,tx+6,ty-6],fill='#ff9ec6' if k==0 else '#ffb3d1');d.point((tx-2,ty-15),fill=W)
wp.save('img/wallpaper.png')
for n,(x,y) in enumerate([(10,100),(110,95),(200,60),(60,20)],1):wp.crop((x,y,x+96,y+72)).save(f'photos/photo{n}.png')
# ---- v2 sprites ----
def outline(im):
    p=im.load();w,h=im.size;o=im.copy();q=o.load()
    for y in range(h):
        for x in range(w):
            if p[x,y][3]==0 and any(0<=x+a<w and 0<=y+b<h and p[x+a,y+b][3] and p[x+a,y+b][:3]!=(0x4b,0x23,0x40) for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=(0x4b,0x23,0x40,255)
    return o
SK='#ffd4b6'
def person(d,x,y,hair,shirt,long):
    d.rectangle([x+2,y+2,x+7,y+7],fill=SK);d.rectangle([x+1,y,x+8,y+3],fill=hair)
    if long:d.rectangle([x+1,y+3,x+2,y+11],fill=hair);d.rectangle([x+7,y+3,x+8,y+11],fill=hair)
    d.point((x+3,y+5),fill=K);d.point((x+6,y+5),fill=K);d.point((x+2,y+6),fill=PK);d.point((x+7,y+6),fill=PK)
    d.rectangle([x+2,y+8,x+7,y+14],fill=shirt);d.rectangle([x,y+9,x+1,y+13],fill=shirt);d.rectangle([x+8,y+9,x+9,y+13],fill=shirt)
    d.rectangle([x+3,y+15,x+4,y+19],fill='#5b6fa8' if not long else SK);d.rectangle([x+5,y+15,x+6,y+19],fill='#5b6fa8' if not long else SK)
def save(n,fn,w,h):
    i,d=new(w,h);fn(d);outline(i).save(f'img/{n}.png')
save('boy',lambda d:person(d,1,1,'#33252a','#7da6cf',0),12,22);save('girl',lambda d:person(d,1,1,'#57352d','#ff8fb8',1),12,22)
def hugs(d):
    person(d,7,3,'#57352d','#ff8fb8',1);person(d,1,3,'#33252a','#7da6cf',0);d.rectangle([3,12,13,14],fill='#7da6cf');d.rectangle([9,11,12,12],fill='#7da6cf');d.rectangle([4,14,5,14],fill=SK);spr(d,5,0,HEART[:6],{'K':K,'R':R,'W':W})
save('hug',hugs,18,24)
def tree(d):
    for k,(w,y) in enumerate([(14,6),(20,15),(26,24)]):d.polygon([(16,y-6),(16-w//2-1,y+8),(16+w//2+1,y+8)],fill=K);d.polygon([(16,y-4),(16-w//2,y+7),(16+w//2,y+7)],fill=G if k%2==0 else '#4fa850')
    d.rectangle([14,32,17,38],fill='#7a4a3a');d.polygon([(16,0),(14,3),(18,3)],fill=Y)
    random.seed(3)
    for _ in range(14):
        x=random.randint(9,22);y=random.randint(10,31);d.point((x,y),fill=random.choice([R,Y,W,B]))
save('tree',tree,32,40)
i,d=new(16,16);d.polygon([(8,0),(2,6),(14,6)],fill=G);d.polygon([(8,4),(1,11),(15,11)],fill=G);d.rectangle([7,11,8,14],fill='#7a4a3a');d.point((8,0),fill=Y);d.point((5,7),fill=R);d.point((10,9),fill=Y);i.save('img/xmas.png')
def hugicon():
    i=Image.open('img/hug.png').resize((13,16),Image.NEAREST);o,_=new(16,16);o.paste(i,(1,0));o.save('img/hugicon.png')
hugicon()
def cas(d):
    box(d,0,3,16,11,PK);box(d,2,5,12,5,W);d.ellipse([3,6,6,9],fill=K);d.ellipse([9,6,12,9],fill=K);d.rectangle([4,11,11,12],fill=LP)
icon('cassette',cas)
def ily(d):
    box(d,0,1,16,14,W);d.rectangle([1,2,14,4],fill=DP);spr(d,4,6,HEART,{'K':K,'R':R,'W':W})
icon('iloveyou',ily)
def cassb(d):
    box(d,0,0,64,40,'#ffb3d1');box(d,6,3,52,24,W);box(d,8,5,48,6,LP);d.rectangle([10,7,40,8],fill=DP);box(d,10,13,44,12,'#6b3f5e');d.rectangle([20,32,43,37],fill=LP);d.rectangle([2,2,3,3],fill=K);d.rectangle([60,2,61,3],fill=K)
    d.polygon([(8,39),(14,30),(50,30),(56,39)],fill=K)
save('cassette_big',cassb,64,40)
def reel(d):
    d.ellipse([0,0,10,10],fill=K);d.ellipse([1,1,9,9],fill=W);d.rectangle([5,1,5,9],fill=K);d.rectangle([1,5,9,5],fill=K);d.ellipse([3,3,7,7],fill=PK)
i,d=new(11,11);reel(d);i.save('img/reel.png')
def envc(d):
    box(d,0,6,32,20,W);d.polygon([(0,6),(31,6),(16,17)],fill=LP);[d.point((x,6+(x if x<16 else 31-x)*11//16),fill=K) for x in range(32)];spr(d,13,15,HEART[:6],{'K':K,'R':R,'W':W})
def envo(d):
    box(d,0,6,32,20,W);d.polygon([(0,6),(31,6),(16,0)],fill=DP);d.polygon([(2,24),(16,13),(29,24)],fill=LP);spr(d,13,8,HEART[:6],{'K':K,'R':R,'W':W})
save('env_closed',envc,32,28);save('env_open',envo,32,28)
def frame(d):
    d.rectangle([0,0,23,23],fill=K);d.rectangle([1,1,22,22],fill=PK);d.rectangle([3,3,20,20],fill=K);d.rectangle([4,4,19,19],fill=W)
    for x,y in((1,1),(22,1),(1,22),(22,22)):d.point((x,y),fill=Y)
i,d=new(24,24);frame(d);[i.putpixel((x,y),(0,0,0,0)) for x in range(5,19) for y in range(5,19)];i.save('img/frame.png')
i,d=new(48,20)
for dx,dy,r in[(0,0,6),(9,-2,8),(19,0,7),(28,1,6)]:d.ellipse([10+dx-r,10+dy-r,10+dx+r,10+dy+r],fill='#ffe1ec')
d.rectangle([3,12,38,17],fill='#ffe1ec');d.rectangle([3,16,38,17],fill='#ffbad5');i.save('img/cloud.png')
i,d=new(5,5);[d.point(p,fill=W) for p in[(2,0),(2,1),(2,2),(2,3),(2,4),(0,2),(1,2),(3,2),(4,2)]];i.save('img/spark.png')
# dream home 160x100
dh=wp.crop((0,70,160,170)).convert('RGBA');d=ImageDraw.Draw(dh)
d.rectangle([52,52,52+46,52+30],fill=K);d.rectangle([53,53,52+45,52+29],fill='#fff4e0');d.polygon([(46,53),(75,28),(104,53)],fill=K);d.polygon([(50,52),(75,31),(100,52)],fill=DP)
d.rectangle([88,30,92,42],fill=K);d.rectangle([89,31,91,42],fill='#b35f50');d.rectangle([69,64,80,82],fill=K);d.rectangle([70,65,79,82],fill=PK)
for wx in(58,86):d.rectangle([wx,58,wx+7,66],fill=K);d.rectangle([wx+1,59,wx+6,65],fill=B)
for x in range(8,150,5):
    if not 44<x<108:d.rectangle([x,80,x+1,87],fill=W);d.point((x,79),fill=K)
d.rectangle([4,84,150,85],fill=W) if False else None
random.seed(11)
for _ in range(60):x=random.randint(2,157);y=random.randint(84,98);d.point((x,y),fill=random.choice([PK,Y,W,'#ff6b8b']));d.point((x,y+1),fill='#3f8f45')
def dog(x,y,c):d.rectangle([x,y,x+6,y+3],fill=c);d.rectangle([x+6,y-2,x+9,y+1],fill=c);d.rectangle([x,y+4,x,y+5],fill=c);d.rectangle([x+5,y+4,x+5,y+5],fill=c);d.point((x+8,y-1),fill=K);d.point((x-1,y-1),fill=c)
dog(20,90,'#c98d52');dog(120,92,'#f4e5c8');dog(128,88,'#3d3438')
dh.save('img/dream.png')
i=Image.open('img/wallpaper.png').crop((0,95,160,175));i.save('img/hugbg.png')
# soft letter music
import wave,struct
R_=16000;out=[]
ch=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]]
buf=[0.0]*(R_*32)
def note(t,f,v,dur):
    s=int(t*R_)
    for k in range(int(dur*R_)):
        if s+k<len(buf):buf[s+k]+=v*math.sin(6.283*f*k/R_)*math.exp(-3.2*k/(dur*R_))*min(1,k/200)
for bar in range(16):
    c=ch[bar%4]
    for k,n in enumerate([0,1,2,1,2,1,0,1]):note(bar*2+k*.25,c[n]*2,.16,1.3)
    for n in c:note(bar*2,n/2,.07,2.4)
with wave.open('music/letter.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(R_);w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*20000)) for v in buf))
