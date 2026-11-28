"""Read XML source cells without modifying the historical transcription workbook."""
from hashlib import sha256
from pathlib import Path
import json,zipfile,xml.etree.ElementTree as E
ROOT=Path(__file__).resolve().parents[2]
PATH=ROOT/'research/data/raw/phase-03a/Drift in pack ice in Weddell Sea 1916.xlsx'
NS={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
def inspect():
    result=[]
    with zipfile.ZipFile(PATH) as z:
        strings=[''.join(x.itertext()) for x in E.fromstring(z.read('xl/sharedStrings.xml'))]
        properties=z.read('docProps/core.xml').decode()
        for row in E.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('.//m:row',NS):
            values={}
            for cell in row:
                v=cell.find('m:v',NS)
                value=v.text if v is not None else ''
                values[''.join(x for x in cell.get('r','') if x.isalpha())]=strings[int(value)] if cell.get('t')=='s' and value else value
            if values.get('A') in ('1915','1916'):
                result.append({'sheet':'Sheet1','row':int(row.get('r')),'date':f"{values['A']}-{int(values['B']):02}-{int(values['C']):02}",
                    'latitude':values.get('D'),'longitude':values.get('E'),'coordinate_cells':[f"D{row.get('r')}",f"E{row.get('r')}"]})
    return {'sha256':sha256(PATH.read_bytes()).hexdigest(),'properties_xml':properties,'rows':result,
        'interpretation':'Digital workbook metadata dated 2015, creator Gail Kelly; not manuscript metadata. ADC identity and computations unresolved.'}
if __name__=='__main__':
    out=ROOT/'research/data/processed/phase-03c1';out.mkdir(parents=True,exist_ok=True)
    (out/'workbook-inspection.json').write_text(json.dumps(inspect(),indent=2),encoding='utf-8')
