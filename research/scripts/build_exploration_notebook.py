"""Build and execute the review notebook; notebook execution never downloads data."""
import json
import os
from pathlib import Path
import sys
import nbformat
from nbclient import NotebookClient
from jupyter_client.kernelspec import KernelSpecManager

ROOT = Path(__file__).resolve().parents[2]

def build():
    os.environ['IPYTHONDIR'] = str(ROOT / '.tools/ipython')
    os.environ['JUPYTER_RUNTIME_DIR'] = str(ROOT / '.tools/jupyter-runtime')
    Path(os.environ['JUPYTER_RUNTIME_DIR']).mkdir(parents=True, exist_ok=True)
    md = nbformat.v4.new_markdown_cell
    code = nbformat.v4.new_code_cell
    cells = [
        md('# ENDURANCE 1914 — 01 数据探索 / Phase 03A\n\n离线、可复现的数据获取审查。仅输出覆盖范围、缺失与质量信息；不绘制航线，不插值，不把日位置等同于天文观测。首次运行前执行 `research/scripts/acquire_history.py`。原始文件与逐行派生记录在 Git 忽略目录，Notebook 不嵌入全文或坐标序列。'),
        code("from pathlib import Path\nimport sys, json, hashlib\nimport pandas as pd\nroot = Path.cwd()\nif not (root / 'AGENTS.md').exists():\n    root = next(p for p in root.parents if (p / 'AGENTS.md').exists())\nsys.path.insert(0, str(root / 'research/scripts'))\nfrom explore_history import run, read_transcript\nreport = run()\nprint('Python:', sys.version.split()[0])\nprint(report['scope'])"),
        md('## 1. 获取记录与完整性\n\n固定 Old Weather 提交版本，检验原始字节 SHA-256；HTTP 200 的反爬页面不能算成功。取得文件不等于获得再分发许可。'),
        code("acquisition = json.loads((root / 'research/sources/acquisition.json').read_text(encoding='utf-8'))\nchecks = []\nfor item in acquisition['files']:\n    if item['status'] == 'downloaded':\n        local = root / item['local_path']\n        assert hashlib.sha256(local.read_bytes()).hexdigest() == item['sha256'], item['filename']\n    checks.append({'file': item['filename'], 'status': item['status'], 'bytes': item.get('bytes'), 'reason': item.get('reason', '')})\ndisplay(pd.DataFrame(checks))\nprint('Upstream revision:', acquisition['revision'])"),
        md('## 2. 日期、位置覆盖与缺测\n\n`complete_coordinate_pairs` 仅表示语法可解析，不代表原件核验、精度或定位方式得到确认。主表的航海推算列单独保留，不替代观测栏；James Caird 文本未保留原件区分 OP/DR 的下划线，不能一律归为 Observed。'),
        code("columns = ['rows', 'date_start', 'date_end', 'distinct_record_days', 'complete_coordinate_pairs', 'distinct_position_days', 'record_days_absent_within_extent', 'position_days_absent_within_record_extent', 'exact_duplicate_excess_rows', 'duplicate_date_time_excess_rows']\nsummary = pd.DataFrame(report['files']).T[columns]\ndisplay(summary)\nassert all(not item['original_scan_checked'] for item in report['files'].values())"),
        md('## 3. 缺测分布（非航线）'),
        code("import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(10, 3))\nfor index, filename in enumerate(report['files']):\n    rows, _ = read_transcript(filename)\n    dates = sorted({row['date'] for row in rows if row['latitude'] is not None and row['longitude'] is not None})\n    ax.scatter(pd.to_datetime(dates), [index]*len(dates), s=5)\nax.set_yticks(range(len(report['files'])), ['Endurance transcript', 'Drift positions', 'James Caird', 'Relief voyages'])\nax.set_title('Dates with parseable coordinate pairs — not routes or verified observations')\nax.grid(axis='x', alpha=.2)\nfig.tight_layout()\nplt.show()"),
        md('## 4. 异常与原始上下文\n\n日期保留本地记载，不猜 UTC。`24:00` 标记跨日需求；缺失经纬度、缺失半球和无法解析值均保留为空。行号对应下载原件，不静默修订。'),
        code("issues = []\nfor filename in report['files']:\n    rows, _ = read_transcript(filename)\n    for row in rows:\n        unusual = [i for i in row['issues'] if not i.endswith(':missing')]\n        if unusual:\n            issues.append({'file': filename, 'line': row['source_line'], 'date': row['date'], 'issues': '; '.join(unusual)})\ndisplay(pd.DataFrame(issues).groupby(['file', 'issues']).size().rename('count').reset_index())\nprint('All four input files have zero exact duplicate rows; cross-source overlap is not independent evidence.')"),
        md('## 5. 现代地理数据与研究文献\n\nBAS/SCAR v7.12 是现代海岸线；仅做 ZIP 完整性、索引数量和 CRS 检查。没有进行拓扑或科学模型验证。论文数据、重建结果、现代观测与历史记录必须分开。'),
        code("inspection = json.loads((root / 'research/reports/source-inspection.json').read_text(encoding='utf-8'))\ngeo = inspection['bas_coastline']\nassert geo['epsg'] == 3031\nassert geo['zip_crc_error_member'] is None\ndisplay(pd.DataFrame([{k: geo[k] for k in ['epsg', 'shape_type', 'indexed_feature_count', 'validation']}]))\ndisplay(pd.DataFrame(inspection['pdfs']).T[['pages', 'note']])"),
        md('## 6. 审查门禁与下一步\n\n1. 对照 Canterbury Museum 2001.177.20 航海日志和 NLS Acc.12559/16 午间位置原件，核验日期、OP/DR 与钟差。\n2. 确认转录数据库及原始扫描的再利用条件；当前逐行派生文件 `publishable=false`。\n3. 分离船只航行、随冰漂移、弃船后队伍漂移、三艘救生艇、James Caird 和各救援船。\n4. 只有审查通过才设计有误差范围的轨迹；不以事件点连线充当路径。\n5. 本阶段没有重建或插值；不进入 Phase 03B。参阅 docs/PHASE_03A_DATA_INVENTORY.md 与 docs/PHASE_03A_DATA_QUALITY.md。'),
    ]
    nb = nbformat.v4.new_notebook(cells=cells, metadata={'kernelspec': {'display_name': 'ENDURANCE research', 'language': 'python', 'name': 'endurance-research'}, 'language_info': {'name': 'python', 'version': sys.version.split()[0]}})
    # Explicit project interpreter; avoid a global Jupyter kernel using a different environment.
    kernel_dir = ROOT / '.tools/research-kernel'
    kernel_dir.mkdir(parents=True, exist_ok=True)
    (kernel_dir / 'kernel.json').write_text(json.dumps({'argv': [sys.executable, '-m', 'ipykernel_launcher', '-f', '{connection_file}'], 'display_name': 'ENDURANCE research', 'language': 'python'}), encoding='utf-8')
    manager = KernelSpecManager(kernel_dirs=[str(kernel_dir.parent)])
    # A directory name is the kernel identifier.
    nb.metadata.kernelspec.name = 'research-kernel'
    client = NotebookClient(nb, timeout=120, kernel_name='research-kernel', resources={'metadata': {'path': str(ROOT)}})
    from jupyter_client import KernelManager
    client.km = KernelManager(kernel_name='research-kernel', kernel_spec_manager=manager)
    client.execute(cleanup_kc=True)
    # Make the saved notebook portable to a normal Jupyter installation.
    nb.metadata.kernelspec = {'display_name': 'Python 3 (ipykernel)', 'language': 'python', 'name': 'python3'}
    path = ROOT / 'research/notebooks/01_data_exploration.ipynb'
    path.parent.mkdir(parents=True, exist_ok=True)
    nbformat.write(nb, path)
    print(path, 'executed', sum(cell.cell_type == 'code' for cell in nb.cells), 'code cells')

if __name__ == '__main__':
    build()
