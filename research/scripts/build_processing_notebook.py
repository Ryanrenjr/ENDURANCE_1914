"""Execute the restricted Phase 03B notebook and save all figures locally."""
import json,os,sys
from pathlib import Path
import nbformat
from nbclient import NotebookClient
from jupyter_client import KernelManager
from jupyter_client.kernelspec import KernelSpecManager
ROOT=Path(__file__).resolve().parents[2]

def build():
    md=nbformat.v4.new_markdown_cell; code=nbformat.v4.new_code_cell
    cells=[md('# Phase 03B — Historical processing and quality control\n\nLOCAL RESEARCH ONLY / 未确认派生数据再分发许可。全部位置为未核验转录候选点；WGS84 仅为工作假设，不是已完成历史基准转换。无插值、无轨迹连线、无公开发布。原件、OP/DR、时钟与阶段边界仍需人工审查。'),
      code("from pathlib import Path\nimport sys,json\nroot=Path.cwd()\nsys.path.insert(0,str(root/'research/scripts'))\nfrom build_observation_dataset import run,OUT\nrows,qc,summary=run()\nimport pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nframe=pd.DataFrame(rows)\nvalid=frame[frame.coordinates_wgs84_assumed.notna()].copy()\nstats=pd.DataFrame(summary['datasets']).T\nfigdir=OUT/'figures'\nfigdir.mkdir(exist_ok=True)\ndef save(name):\n    plt.tight_layout()\n    plt.savefig(figdir/(name+'.png'),dpi=150)\n    plt.show()\ndisplay(stats)\nprint('Total',len(rows),'parseable pairs',len(valid),'verified originals',frame.original_verified.sum())"),
      md('## 1. 各数据集记录数（保留同日多条记录）'),
      code("stats[['records','valid_pairs']].astype(int).plot.bar(figsize=(9,4),rot=0)\nplt.title('Dated records and parseable candidate pairs (not verified observations)')\nsave('01_record_counts')"),
      md('## 2. 时间覆盖：有记录与有坐标是两回事'),
      code("days=pd.date_range(frame.source_date.min(),frame.source_date.max())\nids=list(stats.index)\ncoverage=np.zeros((len(ids),len(days)))\nfor i,source in enumerate(ids):\n    part=frame[frame.source_id==source]\n    for day in part.source_date: coverage[i,days.get_loc(pd.Timestamp(day))]=1\n    for day in part[part.coordinates_wgs84_assumed.notna()].source_date: coverage[i,days.get_loc(pd.Timestamp(day))]=2\nplt.figure(figsize=(12,3))\nplt.imshow(coverage,aspect='auto',interpolation='nearest',vmin=0,vmax=2,cmap='viridis')\nplt.yticks(range(len(ids)),ids)\nticks=np.arange(0,len(days),90)\nplt.xticks(ticks,[days[t].strftime('%Y-%m-%d') for t in ticks],rotation=30)\nplt.colorbar(ticks=[0,1,2],label='0 absent / 1 record only / 2 candidate pair')\nsave('02_time_coverage')"),
      md('## 3. 有效经纬度数值分布：语法有效不等于史实准确'),
      code("fig,axes=plt.subplots(1,2,figsize=(10,3))\nfor source,group in valid.groupby('source_id'):\n    axes[0].hist(group.longitude,bins=24,alpha=.4,label=source)\n    axes[1].hist(group.latitude,bins=24,alpha=.4,label=source)\naxes[0].set_xlabel('Longitude (degrees, assumed WGS84)')\naxes[1].set_xlabel('Latitude (degrees, assumed WGS84)')\naxes[0].legend(fontsize=7)\nsave('03_coordinate_distributions')"),
      md('## 4. 缺失与格式错误分布（气象多次记录没有位置并非都属错误）'),
      code("stats[['latitude_blank','longitude_blank','unparseable_nonempty_coordinates']].astype(int).plot.bar(figsize=(10,4),rot=0)\nplt.title('Blank cells versus nonempty coordinate parse problems (record counts)')\nsave('04_missing_values')"),
      md('## 5. 分阶段覆盖：分母采用登记的研究时间窗，边界不确定日隔离；并行群体不复制位置'),
      code("phases=pd.DataFrame(summary['phases']).T\ndisplay(phases)\n(phases.position_coverage.astype(float)*100).plot.barh(figsize=(10,4))\nplt.xlabel('Percent of calendar days with candidate positions; no verification implied')\nsave('05_phase_coverage')"),
      md('## 6. 空间散点：不连线。背景仅为现代 Natural Earth 概化地理，非 1915 海冰。'),
      code("from matplotlib.patches import Polygon\nfig,ax=plt.subplots(figsize=(9,8))\nland=json.loads((root/'public/data/land-110m.geojson').read_text())\nfor feature in land['features']:\n    geom=feature['geometry']\n    polygons=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]\n    for polygon in polygons:\n        ax.add_patch(Polygon(polygon[0],facecolor='#e5e8e8',edgecolor='#888',linewidth=.3,zorder=0))\nfor source,group in valid.groupby('source_id'):\n    ax.scatter(group.longitude,group.latitude,s=10,alpha=.7,label=source+' / original unverified')\nax.set_xlim(-85,5);ax.set_ylim(-85,55)\nax.set_xlabel('Longitude / assumed WGS84');ax.set_ylabel('Latitude / assumed WGS84')\nax.legend(fontsize=7);ax.set_title('Candidate points only — no historical path or sea ice')\nsave('06_spatial_candidates')"),
      md('## 7. 来源冲突与异常位置\n\n同日比较并不代表同一时刻，也不代表来源独立。1 km 仅为筛查阈值；两份记录均保留，不依据地图预期选优。WGS84 椭球距离由 pyproj.Geod 计算。'),
      code("cross=pd.DataFrame(qc['cross_source'])\ndisplay(cross[cross.conflict_review])\ndisplay(pd.DataFrame(qc['same_day']))\nfig,axes=plt.subplots(1,2,figsize=(12,5))\naxes[0].hist(cross.distance_km_assumed_wgs84,bins=20)\naxes[0].set_xlabel('Same-date cross-source separation (km)')\nanomaly_ids={a['record_id'] for a in qc['anomalies'] if a['kind']!='time_review'}\nsuspect=valid[valid.record_id.isin(anomaly_ids)]\naxes[1].scatter(valid.longitude,valid.latitude,s=4,c='lightgrey',label='Candidates')\naxes[1].scatter(suspect.longitude,suspect.latitude,s=20,c='firebrick',label='Review flags; retained')\naxes[1].set_xlabel('Longitude');axes[1].set_ylabel('Latitude');axes[1].legend(fontsize=8)\nsave('07_conflicts_and_anomalies')\ndisplay(pd.Series(summary['anomaly_types'],name='flag_count'))\nprint('No preferred source, no deletions, no interpolation. Adjacent-point checks are diagnostics, not route segments.')"),
      md('## 8. 许可与后续门禁\n\n四份转录的研究／原始再分发／派生发布／署名权利均未取得明确完整许可声明。当前仅本地分析，不能将下载可达误认为授权。标准化点、异常明细、图表和本 Notebook 输出均被 Git 忽略；研究结论不能把候选点写成已核验观测。各阶段尚无可直接发布的重建条件。优先复核漂移段原件、钟差、OP/DR 与冲突，再决定局部方法，停止于 03B。')]
    nb=nbformat.v4.new_notebook(cells=cells)
    os.environ['IPYTHONDIR']=str(ROOT/'.tools/ipython'); os.environ['JUPYTER_RUNTIME_DIR']=str(ROOT/'.tools/jupyter-runtime')
    kd=ROOT/'.tools/research-kernel';kd.mkdir(parents=True,exist_ok=True)
    (kd/'kernel.json').write_text(json.dumps({'argv':[sys.executable,'-m','ipykernel_launcher','-f','{connection_file}'],'display_name':'Research','language':'python'}))
    manager=KernelSpecManager(kernel_dirs=[str(kd.parent)])
    client=NotebookClient(nb,timeout=120,kernel_name='research-kernel',resources={'metadata':{'path':str(ROOT)}})
    client.km=KernelManager(kernel_name='research-kernel',kernel_spec_manager=manager)
    client.execute(cleanup_kc=True)
    nb.metadata.kernelspec={'display_name':'Python 3','language':'python','name':'python3'}
    path=ROOT/'research/notebooks/02_data_processing_and_quality.ipynb';nbformat.write(nb,path)
    print(path,'executed code cells',sum(c.cell_type=='code' for c in nb.cells))
if __name__=='__main__':build()
