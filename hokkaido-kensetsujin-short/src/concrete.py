import numpy as np
from PIL import Image,ImageFilter
r=np.random.default_rng(4);W,H=1080,1920
def layer(s,a):
    n=Image.fromarray((r.random((H//s+2,W//s+2))*255).astype('uint8')).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(s*.4))
    n=np.asarray(n,float);return (n-n.mean())/n.std()*a
g=94+layer(260,4.5)+layer(70,2.2)+layer(12,1.2)+layer(1,1.6)
Image.fromarray(np.clip(np.stack([g+1.5,g+.5,g-2],-1),0,255).astype('uint8')).save('assets/concrete.jpg',quality=95)
