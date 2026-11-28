"""Execute the local-only evidence notebook; point plots only, no interpolation."""
import json,os,sys
from pathlib import Path
import nbformat
from nbclient import NotebookClient
from jupyter_client import KernelManager
from jupyter_client.kernelspec import KernelSpecManager
ROOT=Path(__file__).resolve().parents[2]
def build():
    md=nbformat.v4.new_markdown_cell;code=nbformat.v4.new_code_cell
    cells=[md('# Phase 03C1 — Historical position verification\n\nLOCAL ONLY / 未确认发布许可。457 个候选坐标不等于 457 次实测。A/B/C/D 是证据等级，不是测量精度。地图用真实现代 Natural Earth 南极轮廓，不表示 1915 海冰。仅散点、不插值。'),
    code("from pathlib import Path\nimport sys,json\nroot=Path.cwd()\nsys.path.insert(0,str(root/'research/scripts'))\nfrom verify_historical_positions import run,OUT\nrecords,summary=run()\nimport pandas as pd, numpy as np, matplotlib.pyplot as plt\nfrom pyproj import Transformer\nframe=pd.DataFrame(records)\nfigdir=OUT/'figures';figdir.mkdir(exist_ok=True)\ntr=Transformer.from_crs(4326,3031,always_xy=True)\nland=json.loads((root/'public/data/antarctica-110m.geojson').read_text())\ndef base(ax):\n    for feature in land['features']:\n        g=feature['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]\n        for polygon in polys:\n            c=np.asarray(polygon[0]);x,y=tr.transform(c[:,0],c[:,1]);ax.fill(np.array(x)/1000,np.array(y)/1000,color='#dbe2e4',edgecolor='#999',linewidth=.3,zorder=0)\n    ax.set_aspect('equal');ax.set_xlim(-3600,3600);ax.set_ylim(-3600,3600)\n    ax.set_xlabel('EPSG:3031 x / km');ax.set_ylabel('EPSG:3031 y / km')\ndef points(ax,data,key):\n    base(ax)\n    south=data[data.latitude<=-50]\n    for label,part in south.groupby(key):\n        x,y=tr.transform(part.longitude.to_numpy(),part.latitude.to_numpy());ax.scatter(np.array(x)/1000,np.array(y)/1000,s=10,label=str(label))\n    ax.legend(fontsize=7)\ndef save(name):\n    plt.tight_layout();plt.savefig(figdir/(name+'.png'),dpi=140);plt.show()\ndisplay(pd.DataFrame(summary['by_source']).T.fillna(0))\nprint(summary)"),
    md('## 1. 各来源候选点分布\n地图只显示南纬 50°以南的区域候选点，表格保留全部 457 条；其余位置未删除。'),
    code("fig,ax=plt.subplots(figsize=(8,7));points(ax,frame,'source_id');ax.set_title('Southern candidates by transcription source (not verified fixes)');save('01_sources')"),
    md('## 2. 冰漂与营地候选点'),
    code("priority=frame[frame.phase_id.isin(['passive_ice_drift','ice_camp_drift'])]\nfig,ax=plt.subplots(figsize=(8,7));points(ax,priority,'phase_id');ax.set_title('Ship drift and ice-camp candidates; no paths');save('02_ice_drift')"),
    md('## 3. 证据等级\nA：原始扫描日期与完整坐标一致且无未解冲突；B：可靠转录有已证明独立的支持；C：单一可追溯转录；D：存在已识别冲突、主体／位置定义问题。当前 A=0、B=0，不能将 C 称为已验证观测。'),
    code("fig,axes=plt.subplots(1,2,figsize=(12,5));points(axes[0],frame,'grade');frame.grade.value_counts().reindex(['A','B','C','D'],fill_value=0).plot.bar(ax=axes[1],rot=0);axes[1].set_ylabel('Candidate records');save('03_grades')"),
    md('## 4. 两组来源冲突\n双方日期相同，但主表有 1200、漂移表无时刻；时区、观测身份和钟差版本未核实，不能自动挪日或选优。'),
    code("conflicts=json.loads((OUT/'conflict-review.json').read_text())\ndisplay(pd.DataFrame(conflicts))\nfig,axes=plt.subplots(1,2,figsize=(12,5))\nfor ax,c in zip(axes,conflicts):\n    pair=frame[frame.record_id.isin([c['a'],c['b']])]\n    points(ax,pair,'source_id')\n    x,y=tr.transform(pair.longitude.to_numpy(),pair.latitude.to_numpy());x=np.array(x)/1000;y=np.array(y)/1000\n    ax.set_xlim(x.min()-20,x.max()+20);ax.set_ylim(y.min()-20,y.max()+20);ax.set_title(c['date_a']+' / unresolved')\nsave('04_conflict_pairs')"),
    md('## 5. 日期覆盖率\n统计候选位置日期与研究窗分母，证据 A/B 的覆盖率仍为零。'),
    code("s=json.loads((root/'research/reports/phase-03b-summary.json').read_text())\ncoverage=pd.DataFrame(s['phases']).T\ndisplay(coverage[['expected_days','position_days','longest_missing_days']])\n(coverage.position_coverage.astype(float)*100).plot.barh(figsize=(10,4));plt.xlabel('Days with candidate positions (%) — not verified coverage');save('05_date_coverage')"),
    md('## 6. 待核验与新增问题\n全部候选点还需原件与测量方法审查；D 级优先核验。两个扫描已视觉检查，但均不支持当前完整坐标对。99 条 TSV 与同源工作簿一致不构成独立证据。'),
    code("fig,ax=plt.subplots(figsize=(8,7));points(ax,frame[frame.grade=='D'],'source_id');ax.set_title('D-grade candidates retained for review');save('06_pending')\nledger=json.loads((OUT/'review-ledger.json').read_text());display(pd.DataFrame(ledger))\nprint('Direct facsimile comparisons:',summary['original_facsimile_checked_records'],'matching full coordinate pairs:',summary['original_date_and_full_coordinate_match_records'])"),
    md('## 7. 运动主体的空间分布'),
    code("fig,ax=plt.subplots(figsize=(9,7));points(ax,frame,'entity_id');ax.set_title('Candidate entity assignments; unresolved vessels remain unresolved');save('07_entities')\nprint('No interpolation, no coordinate replacements, no public export.')"),
    md('## 8. 不确定性与 03C2 准入\n\n书写的分／秒位不等于测量误差。天文定时、钟差追溯修正、折射、推算到正午与地点定义可能影响记录。datum 保持未知，仅有 WGS84 工作假设，没有误差半径或置信区间。原件匹配、独立性、时刻、OP/DR、主体和权利未清前，不对真实历史段插值；03C2 先设计留出验证、短间隔对照和断点策略，本 Notebook 不执行。')]
    n=nbformat.v4.new_notebook(cells=cells)
    os.environ['IPYTHONDIR']=str(ROOT/'.tools/ipython');os.environ['JUPYTER_RUNTIME_DIR']=str(ROOT/'.tools/jupyter-runtime')
    kd=ROOT/'.tools/research-kernel';kd.mkdir(parents=True,exist_ok=True)
    (kd/'kernel.json').write_text(json.dumps({'argv':[sys.executable,'-m','ipykernel_launcher','-f','{connection_file}'],'display_name':'Research','language':'python'}))
    manager=KernelSpecManager(kernel_dirs=[str(kd.parent)])
    client=NotebookClient(n,timeout=120,kernel_name='research-kernel',resources={'metadata':{'path':str(ROOT)}})
    client.km=KernelManager(kernel_name='research-kernel',kernel_spec_manager=manager);client.execute(cleanup_kc=True)
    n.metadata.kernelspec={'display_name':'Python 3','language':'python','name':'python3'}
    path=ROOT/'research/notebooks/03_historical_position_verification.ipynb';nbformat.write(n,path)
    print(path,'executed',sum(c.cell_type=='code' for c in n.cells),'code cells')
if __name__=='__main__':build()
