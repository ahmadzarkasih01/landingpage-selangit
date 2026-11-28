import math, sys
W,H=900,640
def rings(cx,cy,R,aspect,n,seed):
    out=[]
    for k in range(1,n+1):
        t=k/n
        pts=[]
        for i in range(181):
            a=2*math.pi*i/180
            d=1+0.13*math.sin(3*a+seed+t*1.7)+0.07*math.sin(5*a+seed*1.9-t*2.3)+0.035*math.sin(8*a+seed*0.7+t*3.1)
            r=t*R*d
            pts.append((cx+r*math.cos(a),cy+r*aspect*math.sin(a)))
        out.append("M"+" L".join(f"{x:.0f},{y:.0f}" for x,y in pts)+"Z")
    return out
paths=rings(640,240,330,0.72,16,0.6)+rings(170,500,230,0.65,11,2.4)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#1E4D3B" stroke-opacity=".3" stroke-width="1.1" stroke-linejoin="round">'+"".join(f'<path d="{d}"/>' for d in paths)+'</g></svg>'
open(sys.argv[1],'w').write(svg); print(len(svg))
