# Numeroteiden linjat pelin kartoille (js/tielinjat.js). Lähde: OpenStreetMap contributors, Overture Maps Foundation
# käyttö: python3 pack_tiet.py <kansio, jossa reitit_segment.parquet ja map_<alue>.json>
import pyarrow.parquet as pq,shapely,json,sys,collections
from shapely.geometry import box
from shapely.ops import linemerge
K=sys.argv[1];t=pq.read_table(K+'/reitit_segment.parquet',columns=['class','routes','geometry']).to_pydict()
g=shapely.from_wkb(t['geometry']);T=shapely.STRtree(g)
LK={'fi:national':'v','fi:trunk':'k','fi:regional':'s'}
O={};M=json.load(open(K+'/map_maailma.json'))
def poimi(b,W,H,vahin,tol):
    lon0,lat0,lon1,lat1=b;C=collections.defaultdict(list)
    for i in T.query(box(*b),predicate='intersects'):
        for q in t['routes'][i] or []:
            n=(q.get('network') or '').lower()
            if n in LK:C[LK[n]+q['ref']].append(g[i])
            elif q.get('name')=='Sininentie':C['b'].append(g[i])
    o={}
    for k,v in C.items():
        m=linemerge(shapely.unary_union([shapely.transform(shapely.intersection(x,box(*b)),lambda c:__import__('numpy').column_stack(((c[:,0]-lon0)/(lon1-lon0)*W,(lat1-c[:,1])/(lat1-lat0)*H))) for x in v if x.geom_type=='LineString']))
        L=[x for x in (m.geoms if hasattr(m,'geoms') else [m]) if x.geom_type=='LineString' and x.length>vahin]
        L=[x.simplify(tol) for x in L]
        if L:o[k]=[[[round(a),round(c)] for a,c in x.coords] for x in sorted(L,key=lambda x:-x.length)]
    return o
for k in ['saukonkyla','kurejoki','keskusta','hoisko','lehtimaki','kivijarvi','alavus','seinajoki']:
    d=json.load(open(f'{K}/map_{k}.json'));O[k]=poimi(d['b'],1200,1600,90,1.5);print(k,{q:[len(v),sum(len(z) for z in v)] for q,v in O[k].items()})
open('/home/user/alajarvi-tycoon/js/tielinjat.js','w').write('// Numeroteiden linjat pikseleinä 1200×1600-kartalla: v valtatie, k kantatie, s seututie, b Sininen tie. © OpenStreetMap contributors, Overture Maps Foundation\nglobalThis.TIELINJAT='+json.dumps(O,separators=(',',':'))+';\n')
