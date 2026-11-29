"""One-off, idempotent editorial corrections; never reads research coordinates."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
path=ROOT/'public/data/narrative/historical-events.json'
events=json.loads(path.read_text(encoding='utf-8'))
for e in events:
    if e['id']=='rediscovery':
        e['groupState']=None
        e['evidenceNote']={'en':'Contemporary discovery report. Modern regional geography, not a precise wreck fix. The 1916 survival story has ended; no live historical party state is assigned to 2022.','zh':'依据现代发现报告。地图是现代区域参照，不是精确沉船位置。1916年求生故事已经结束，2022年不再分配历史队伍的实时状态。'}
    if e['id']=='south-georgia-landfall':
        e['groupState']['label']={'en':'6 ashore on South Georgia · 22 still on Elephant Island','zh':'6人已登南乔治亚岛 · 22人仍在象岛'}
        e['groupState']['branches'][0]['label']={'en':'Ashore on the south coast of South Georgia','zh':'已在南乔治亚岛南岸登陆'}
        e['groupState']['branches'][0]['id']='south-georgia-six'
    if e['id']=='camp':
        e['title']={'en':'After the sinking, the ice must hold','zh':'船已沉没，浮冰仍须撑住'}
        e['summary']={'en':'They have lived on the ice since abandoning ship on 27 October. This chapter follows the period after the sinking on 21 November: Ocean Camp and Patience Camp, until the boats leave on 9 April.','zh':'他们自10月27日弃船起便已在冰上生活。本章讲述11月21日沉船之后的阶段：先后在海洋营地与耐心营地等待，直到4月9日离冰上艇。'}
        e['evidenceNote']={'en':'The displayed interval begins at the sinking, not the establishment of a camp. Ice-camp life began with abandonment on 27 October. No exact camp drift track is published.','zh':'此时间范围从沉船起算，不是营地建立日期；冰面生活始于10月27日弃船。不发布未经核实的营地漂移轨迹。'}
path.write_text(json.dumps(events,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

locales={
 'polar-photograph':{'alt':'阴云下的南极冰山，现代自然摄影，不是1915年的海冰观测','date':'2025年4月24日发布；实际拍摄日未核验','authenticity':'现代自然摄影，非1915年观测','license':'Unsplash许可；摄影师署名保留'},
 'endurance-photo':{'alt':'1915年威德尔海中张满船帆的坚忍号，原始Paget彩色摄影','date':'1915年；具体拍摄日未核验','collection':'新南威尔士州立图书馆·米切尔图书馆，ON 26-12 / a090012h','authenticity':'原始历史彩色摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区权利仍需审查。请保留米切尔图书馆署名'},
 'elephant-island-party':{'alt':'1916年5月10日的象岛留守队员，不是完整28人队伍合影','date':'据来源记录：1916年5月10日','collection':'James Caird Society，经维基共享资源提供','authenticity':'历史黑白摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区适用性未统一确认'},
 'winter':{'alt':'被海冰包围的坚忍号，赫尔利的极夜摄影','date':'1915年','collection':'澳大利亚历史摄影馆藏；详细记录见来源链接','authenticity':'历史黑白摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区适用性仍待审查'},
 'wreck':{'alt':'受海冰挤压后损坏的坚忍号船体，不是弃船当天的同步影像','date':'1915年11月','collection':'新南威尔士州立图书馆；馆藏编号见来源记录','authenticity':'历史黑白摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区适用性仍待审查'},
 'departure':{'alt':'象岛留守队员挥别James Caird，摄于求援出发阶段','date':'据来源记录：1916年4月24日','collection':'新南威尔士州立图书馆，a423041h','authenticity':'历史黑白摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区适用性仍待审查'},
 'rescue':{'alt':'象岛留守队员被Yelcho接走的历史摄影，并非现代沉船影像','date':'1916年；具体拍摄日未核验','collection':'新南威尔士州立图书馆，FL3181759','authenticity':'历史救援摄影','license':'据来源在澳大利亚及美国属公有领域；其他地区适用性仍待审查'},
 'satellite':{'alt':'威德尔海海冰的现代伪彩色雷达影像，不是1915年实测','date':'1994年10月3日观测；1999年4月15日收入Photojournal','authenticity':'现代遥感观测，非1915年海冰','license':'NASA/JPL使用条件；保留来源与署名，不表示机构背书'},
 'natural-earth':{'alt':'现代概化南极地理参照','date':'数据原始日期未统一核验','authenticity':'现代概化地理，非历史海冰观测','license':'Natural Earth公有领域'},
}
locale_path=ROOT/'public/data/photo-locales.json'
existing=json.loads(locale_path.read_text(encoding='utf-8')) if locale_path.exists() else {}
existing.update(locales)
locale_path.write_text(json.dumps(existing,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Corrected public events and Chinese photograph metadata')
