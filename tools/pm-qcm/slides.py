import sys
from PIL import Image, ImageOps, ImageFilter, ImageEnhance
U='/mnt/user-data/uploads/'
OUT='../../pm-qcm/pages/'
W43=(1200,900); W169=(1280,720)
S={ # name: (file, quad TL,TR,BR,BL or ('crop',box), size)
'01-content':('2573a504-41c18fc1-1e82-4f17-b9c5-8f1e49d43baa',[(236,747),(697,724),(727,1069),(254,1107)],W43),
'02-features-1':('be37fd24-2385bf56-9a94-4750-ae58-cdca7ddbdf4f',[(262,722),(898,726),(912,1208),(258,1213)],W43),
'03-features-2':('a9576a45-ad799c4d-8462-4f66-90e6-14b76c1dee83',[(232,787),(966,797),(978,1356),(222,1352)],W43),
'04-examples':('67b4a1bf-15c3d84b-ea66-492b-ab6f-cd141505421b',[(242,573),(1104,577),(1116,1225),(241,1229)],W43),
'05-lifecycle':('a78120b6-3e8a69d6-fc3b-46bc-9b46-9f025c76532e',[(28,462),(1058,465),(1060,1246),(2,1232)],W43),
'06-construction':('c144def0-eff582ba-f6d9-4b19-aa1b-2bb53f1349c4',('crop',(0,40,1150,1140)),None),
'07-dod':('0ac144cc-4910892f-dd8e-45ac-b811-22a34bb60945',[(80,578),(1160,588),(1172,1392),(75,1400)],W43),
'08-pharma':('392a659b-e631bef6-e760-4e55-89d9-95e637f410ad',('crop',(0,0,1160,843)),None),
'09-floats':('702a172d-dc9d77d6-7a87-49d0-ae01-51d962b54f6e',[(120,402),(1100,462),(1110,1088),(120,1106)],(1150,740)),
'10-network-example':('77808665-a0a13a89-2699-4919-9915-ba150ed3eb03',[(0,335),(1055,428),(1048,1048),(0,1055)],W169),
'11-abc-times':('963222a2-68ee4fa7-f5cb-477b-a97c-c5f173525abc',[(10,310),(1145,372),(1150,1000),(10,1030)],W169),
'12-abc-predecessors':('c5dfc196-da071200-1644-4b54-aead-1180bf6f9ba4',[(0,255),(1112,375),(1102,1005),(0,980)],W169),
'13-cp-step3':('6d521aba-9fa2c1c0-5e0c-4dfa-acec-4ca4968909b9',[(5,270),(1140,370),(1135,995),(0,990)],W169),
'14-cp-step2':('385331f1-e65034e4-112c-452a-b6aa-1901b600a7e2',[(15,110),(1160,240),(1140,880),(0,845)],W169),
'15-cp-step1':('2104d922-56011fb3-b658-45e9-b6d1-2eb49a77f694',[(62,290),(1195,375),(1190,1008),(55,1020)],W169),
'16-project-network':('003feac4-b6b692e7-79e2-4006-8731-7ec880eebaa2',[(0,350),(1140,440),(1145,1075),(0,1070)],W169),
'17-pert-cpm':('20f736ac-4638957e-0be4-40e7-a5a6-b2baeeecd851',[(0,318),(1140,400),(1145,1040),(0,1045)],W169),
'18-risk':('d967d276-9e2bf63b-b6dc-49a1-beea-573882693faf',[(155,317),(1025,360),(1045,1008),(165,1030)],W43),
'19-quality':('93101acd-5751c40c-f26c-47a2-be34-07872ed179b5',[(130,325),(1003,343),(1012,925),(140,942)],W43),
'20-deming':('1798ea83-643b9404-5684-4564-8bca-f3bf7dea4204',[(93,222),(1023,238),(1037,855),(108,877)],W43),
'21-cost-values':('4de65a70-232c368b-e9d4-431f-87bc-e49c69521642',[(75,280),(995,295),(1015,975),(88,998)],W43),
'22-cost-scurve':('2c1e7afb-cdc74a6f-7ef8-46b2-b3b6-2177628e5099',[(0,390),(905,430),(925,1092),(0,1115)],W43),
'23-time-float-cp':('56f64789-e16324fd-0b96-4e82-a2ad-2e958ee2a11a',[(42,268),(965,310),(970,985),(40,995)],W43),
'24-network-diagrams':('45e4fa39-f06edf60-b815-4192-8656-beb430a5885f',[(125,367),(1030,408),(1037,1078),(110,1082)],W43),
'25-relationships':('b666671e-31f336bf-b1ae-4cbc-b5c9-40971f65f0dd',[(30,178),(963,226),(963,907),(32,915)],W43),
'26-durations':('09f6c953-40326fd5-c0da-4a9d-94e2-e9f5ac05503b',[(72,280),(988,297),(1010,970),(88,1000)],W43),
'27-scope-pmi':('4e3e30b7-e1c11e5d-1807-480e-b7b6-9cdd2730892b',[(57,258),(973,275),(990,945),(72,975)],W43),
'28-product-project-scope':('ff2f9af1-338a8faf-b8cc-4c8a-94b0-273c0e090107',[(128,308),(1018,342),(1025,998),(128,1007)],W43),
'29-whiteboard-cp':('c5f1731a-b7e97dab-c7f3-4343-a80e-2d72e1dd688b',('crop',(10,170,1200,1040)),None),
}
import numpy as np
def coeffs(dst, src):
    A=[];B=[]
    for (x,y),(X,Y) in zip(dst,src):
        A.append([x,y,1,0,0,0,-X*x,-X*y]);B.append(X)
        A.append([0,0,0,x,y,1,-Y*x,-Y*y]);B.append(Y)
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()
only=sys.argv[1:]
for n,(f,q,size) in S.items():
    if only and n not in only: continue
    im=Image.open(U+f+'.jpeg').convert('RGB')
    if q[0]=='crop': out=im.crop(q[1])
    else:
        w,h=size
        out=im.transform(size,Image.PERSPECTIVE,coeffs([(0,0),(w,0),(w,h),(0,h)],q),Image.BICUBIC)
    # cleanup: whiten the bluish projector cast, stretch contrast, sharpen
    out=ImageOps.autocontrast(out,cutoff=(1,2))
    a=np.asarray(out).astype(np.float32)
    gray=a.mean(axis=2,keepdims=True)
    sat=(a.max(axis=2)-a.min(axis=2))[...,None]
    # pixels that are bright and low-ish saturation -> push to white (background)
    lo,hi=(170,230) if n in ('06-construction','08-pharma','29-whiteboard-cp') else (120,190)
    m=np.clip((gray-lo)/(hi-lo),0,1)*np.clip(1-sat/140,0,1)
    a=np.clip(a+(255-a)*m*0.9,0,255)
    out=Image.fromarray(a.astype(np.uint8))
    out=ImageEnhance.Contrast(out).enhance(1.15)
    out=out.filter(ImageFilter.UnsharpMask(radius=2,percent=110 if n!='01-content' else 60,threshold=3))
    out.save(OUT+n+'.jpg',quality=86)
print('ok')
