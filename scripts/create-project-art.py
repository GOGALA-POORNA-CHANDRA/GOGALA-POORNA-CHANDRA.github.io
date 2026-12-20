"""Generate the technical illustrations used in the portfolio project cards."""
from pathlib import Path
from math import sin, cos, pi

ASSETS = Path(__file__).resolve().parents[1] / "assets"

def rect(x,y,w,h,fill,stroke="none",r=0,extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" {extra}/>'

def line(x,y,a,b,color,opacity=1):
    return f'<path d="M{x} {y}L{a} {b}" stroke="{color}" opacity="{opacity}" fill="none"/>'

def label(x,y,s,color="#bed0ff",size=10):
    return f'<text x="{x}" y="{y}" fill="{color}" font-family="monospace" font-size="{size}" letter-spacing="1">{s}</text>'

def circle(x,y,r,fill,stroke="none"):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}"/>'

def panel(x,y,w,h,content,tilt=True):
    transform = f'transform="translate({x} {y}) matrix(1 .13 -.22 .94 0 0)"' if tilt else f'transform="translate({x} {y})"'
    return f'<g {transform}><g transform="translate(8 10)" opacity=".7">{rect(0,0,w,h,"#030916","#314878",12)}</g>{rect(0,0,w,h,"url(#panel)","#668cff",12)}{content}</g>'

def base(accent, name, content):
    grid = ''.join(line(x,0,x,400,accent,.11) for x in range(0,801,32))
    grid += ''.join(line(0,y,800,y,accent,.11) for y in range(0,401,32))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400">
<defs>
 <radialGradient id="bg" cx="52%" cy="48%" r="72%"><stop stop-color="{accent}" stop-opacity=".46"/><stop offset="1" stop-color="#071020"/></radialGradient>
 <linearGradient id="panel" x2="1" y2="1"><stop stop-color="#283d6a"/><stop offset=".5" stop-color="#111f3c"/><stop offset="1" stop-color="#0c1428"/></linearGradient>
 <linearGradient id="metal" x2=".9" y2="1"><stop stop-color="#d5e1ff"/><stop offset=".32" stop-color="{accent}"/><stop offset=".65" stop-color="#233e93"/><stop offset="1" stop-color="#99b5ff"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="{accent}" stop-opacity=".45"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
</defs>
{rect(0,0,800,400,"#071020")}{rect(0,0,800,400,"url(#bg)")}
<g>{grid}</g><ellipse cx="410" cy="310" rx="320" ry="75" fill="url(#glow)"/>
<path d="M28 48V28H48 M752 28H772V48 M28 352V372H48 M752 372H772V352" stroke="{accent}" fill="none"/>
{label(44,55,name,accent,11)}{label(670,355,"GPC / LAB",accent,10)}
{content}</svg>'''

def profile():
    back = panel(270,70,270,210, label(18,26,"JOB REQUIREMENTS") + ''.join(rect(18,45+i*19,210-i*24,5,"#536fa9",r=2) for i in range(5)))
    body = label(18,25,"CANDIDATE PROFILE") + line(18,35,280,35,"#5271ab")
    body += circle(44,72,19,"url(#metal)") + rect(76,54,142,7,"#afc4ff",r=3) + rect(76,69,96,5,"#6582c1",r=2)
    body += rect(18,103,258,49,"#182e5e","#4265bb",6) + label(28,122,"MATCH WORKFLOW","#a9beff",9)
    body += ''.join(rect(29+i*52,132,38,5,"#789bff",r=2) for i in range(4))
    front = panel(176,132,300,170,body)
    return base("#6088ff","AI / RECRUITMENT",back+front)

def recharge():
    body = rect(12,13,102,8,"#759aff",r=4)+label(16,49,"PLAN","#b8ceff",9)
    body += label(16,77,"299","#e3edff",27)+rect(15,93,100,5,"#4a67a7",r=2)
    body += rect(15,109,100,22,"#315cdd",r=6)+label(33,124,"RECHARGE","#ffffff",8)
    phone = panel(328,65,132,195,body)
    shadow = panel(252,106,132,195,label(16,25,"HISTORY")+''.join(rect(15,42+i*28,100,19,"#2d4576",r=4) for i in range(5)))
    return base("#429cff","FULL STACK / MOBILE",shadow+phone)

def vehicle():
    b = label(18,25,"SERVICE DASHBOARD")+line(18,35,280,35,"#50699e")
    for i,(name,col) in enumerate([("BOOKING","#6a9cff"),("IN SERVICE","#6f83ff"),("COMPLETE","#75c7dc")]):
        b += rect(18,48+i*34,253,27,"#1c3157","#405c91",5)+circle(32,61+i*34,5,col)+label(47,65+i*34,name,"#c9d8ff",9)
    return base("#59a7ed","FULL STACK / SERVICE",panel(263,69,284,150,label(15,24,"WORK ORDERS")+''.join(rect(15,40+i*22,230-i*20,6,"#456aa1",r=3) for i in range(4)))+panel(192,124,290,160,b))

def library():
    art = ''
    for i in range(5):
        x=225+i*46; y=92+(i%2)*12; h=195-(i%2)*12
        art += f'<g transform="translate({x} {y}) skewY(9)">' + rect(0,0,38,h,"url(#metal)","#93aeff",4)
        art += rect(5,9,28,3,"#d7e4ff",r=1)+rect(5,h-16,28,3,"#c6d7ff",r=1)
        art += label(11,38,f"0{i+1}","#e2ebff",9)+'</g>'
    art += line(180,312,590,312,"#92afff",.7)
    return base("#758aff","JAVA / LIBRARY",art)

def rag():
    art = ''
    for x,title in [(135,"DOCS"),(330,"VECTORS"),(525,"LLM")]:
        art += panel(x,115,122,116,label(12,23,title,"#c6d7ff",10))
        for j in range(4):
            for k in range(4):
                art += circle(x+19+k*19-j*3,154+j*13+k*2,2.6,"#8baaff")
    art += '<path d="M247 199H309 M447 199H510" stroke="#a7bdff" stroke-width="2" stroke-dasharray="5 4"/>'
    return base("#697cff","GEN AI / RETRIEVAL",art)

def grounding():
    body = label(18,25,"CLAIM CHECK")+line(18,35,270,35,"#50699e")
    for i,(name,color) in enumerate([("SUPPORTED","#70d9bf"),("NOT FOUND","#ffc081"),("SUPPORTED","#70d9bf")]):
        y=48+i*33
        body += rect(18,y,235,25,"#1b2c4b","#45649c",5)+circle(30,y+12,4,color)+label(41,y+16,name,color,9)
    policy = panel(290,62,230,182,label(16,25,"REFERENCE POLICY")+''.join(rect(16,44+i*18,190-i*17,5,"#5376b4",r=2) for i in range(6)))
    return base("#5aa8ff","PYTHON / GROUNDING",policy+panel(175,128,270,150,body))

def vision():
    art = '<g transform="translate(400 193)">'
    art += '<ellipse rx="108" ry="145" fill="#17315a" stroke="#94aeff"/>'
    for i in range(-5,6):
        x=i*17
        art += f'<path d="M{x*.25} -140 Q{x*2.1} 0 {x*.5} 137" fill="none" stroke="#7397ff" opacity=".7"/>'
    for i in range(-6,7):
        y=i*19
        art += f'<path d="M-100 {y} Q0 {y+20} 100 {y}" fill="none" stroke="#7397ff" opacity=".7"/>'
    art += '<path d="M-66 -35 Q-42 -48 -20 -30 M20 -30 Q42 -48 66 -35 M0 -20L-13 28 12 28 M-35 63 Q0 83 35 63" fill="none" stroke="#c8d7ff" stroke-width="3"/>'
    art += '<path d="M-129 -115H-109 M-129 -115V-95 M129 -115H109 M129 -115V-95 M-129 115H-109 M-129 115V95 M129 115H109 M129 115V95" stroke="#9ebaff" stroke-width="2" fill="none"/></g>'
    art += label(160,160,"FRAME","#a7bcff",10)+line(160,170,266,170,"#789aff")
    return base("#8b78ef","VISION / CNN",art)

for name, render in [("profile",profile),("recharge",recharge),("vehicle",vehicle),("library",library),("rag",rag),("grounding",grounding),("vision",vision)]:
    (ASSETS / f"project-{name}.svg").write_text(render(), encoding="utf-8")

# Map the blue illustration palette into the cyan and emerald interface palette.
import colorsys
import re
for path in ASSETS.glob("project-*.svg"):
    def recolor(match):
        color = match.group(0)
        r,g,b = (int(color[i:i+2],16)/255 for i in (1,3,5))
        h,s,v = colorsys.rgb_to_hsv(r,g,b)
        if .53 < h < .76 and s > .10:
            r,g,b = colorsys.hsv_to_rgb(.49 if "vision" not in path.name else .45,s,v)
            return "#" + "".join(f"{round(c*255):02x}" for c in (r,g,b))
        return color
    path.write_text(re.sub(r"#[0-9a-fA-F]{6}(?![0-9a-fA-F])",recolor,path.read_text()),encoding="utf-8")
