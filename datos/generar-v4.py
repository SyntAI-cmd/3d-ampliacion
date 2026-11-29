"""Ordena el diseño grande enviado (v3) sin cambiar su organización."""
import json, copy
d = json.load(open('datos/ampliacion-de-planta-v3-enviado.json'))
O = {o['id']: o for o in d['objs']}
def caja(id, x0, y0, x1, y1, **k):
    o = O[id]; o['x'] = round((x0 + x1) / 2, 3); o['y'] = round((y0 + y1) / 2, 3)
    if abs(o['rot']) % 180 == 90: o['w'], o['h'] = round(y1 - y0, 3), round(x1 - x0, 3)
    else: o['w'], o['h'] = round(x1 - x0, 3), round(y1 - y0, 3)
    o.update(k)
def nuevo(**o):
    o.setdefault('rot', 0); o.setdefault('nivel', 'PB'); d['objs'].append(o); O[o['id']] = o
# 1. Agregados por accidente en el centro de la vista, dentro de las balanzas
for k in ['e4a4v2b', 'e4efuxj', 'e4eka9l', 'v2-007']: O.pop(k)
# 2. Restos de las cámaras 4 y 5 dentro de la faena limpia
for k in ['v2-083', 'v2-084', 'v2-090', 'v2-091', 'v2-057', 'v2-059', 'v2-060']: O.pop(k)
O['v2-058'].update(nombre='Paso faena limpia → balanzas', c='--z-lav')
# 3. Grilla: muros de sectores vecinos coincidentes
caja('v2-009', -0.5, 42.25, 12.2, 75.75)
caja('v2-064', 0, 42.75, 8.8, 75.25)
caja('v2-011', 35.7, 42.25, 71.2, 67.75)
caja('v2-015', 71.2, 21.25, 94.2, 31.25)
caja('v2-024', 12.2, 75.75, 41.7, 86.75)
caja('e3ywru2', 12.2, 27.25, 29.0, 42.25, nombre='Salón 11 · uso a definir', alto=5)
caja('e3yl311', 29.0, 27.25, 44.7, 42.25, nombre='Salón 10 · uso a definir', alto=5)
caja('e40hij3', -0.5, 27.25, 12.2, 34.75, nombre='Vestuario 1', alto=3)
caja('e41ccp5', -0.5, 34.75, 12.2, 42.25, nombre='Vestuario 2', alto=3)
caja('e4227q6', 2.2, -1.7, 10.2, 27.25, nombre='Salón 12 · uso a definir', alto=5)
caja('e440dq8', 12.2, 27.25, 44.7, 42.25, nombre='Oficinas · planta alta oeste')
caja('e43q397', 44.7, 31.25, 71.2, 42.25, nombre='Oficinas · planta alta centro')
caja('e47cck9', -7.3, 42.25, -0.5, 86.75, nombre='Alero de descarga de aves', c='--z-bal')
caja('e49mgza', -7.3, -3.2, -0.5, 96.5, nombre='Calle oeste')
caja('e4a7w7c', -7.3, 96.5, 113.05, 102.2, nombre='Calle sur')
caja('v2-005', 108.05, 53.2, 113.05, 96.5, nombre='Ramal al playón')
O.pop('e4apcyd')
O['v2-003']['nombre'] = 'Calle Nueva'
caja('e4duv7i', -0.5, -3.65, 109.0, -3.35, nombre='Muro perimetral norte', alto=2.4)
O['e4flpqu'].update(nombre='Cartel de acceso', z0=1.4, alto=1.6, adosado=False)
O['e4ckbnf']['nombre'] = 'Álamos del estacionamiento'; O['e4ctwhg']['nombre'] = 'Álamos sur'; O['e4d800h']['nombre'] = 'Álamos oeste'
O['v2-135'].update(x=50.6, y=38.8)
# 4. Cámara 4 reubicada al norte: puerta, racks y evaporador propios
nuevo(id='v4-001', tipo='porton', x=78, y=31.25, w=2.4, h=0.35, nombre='Puerta Cámara 4', c='--z-frio', alto=3.5)
nuevo(id='v4-002', tipo='rack', x=82.7, y=21.9, w=21, h=1.1, nombre='Racks Cámara 4', alto=3)
nuevo(id='v4-003', tipo='evaporador', x=71.8, y=26.25, w=2.4, h=0.7, rot=90, nombre='Evaporador Cámara 4', alto=0.6)
# 5. Cuarto camión en la cuarta boca y flujo hacia trozado
nuevo(id='v4-004', tipo='camion', x=107.2, y=49.5, w=8.2, h=2.5, nombre='Camión en portón 4', alto=3.8)
O['v2-148'].update(x=52.95, y=46.6, w=6, rot=-90, nombre='Faena limpia → trozado')
# 6. La zona sucia tenía el mismo color que las oficinas
O['v2-010']['c'] = '--f2'; O['v2-061']['c'] = '--f2'; O['v2-147']['c'] = '--f2'
# 7. Cotas
caja('v2-151', -0.5, 89.25, 101.7, 90.25)
caja('v2-152', -9.2, -1.7, -8.2, 86.75)
d['objs'] = [o for o in d['objs'] if o['id'] in O]
d['nombre'] = 'Ampliación de planta'
json.dump(d, open('datos/ampliacion-de-planta-v4.json', 'w'), ensure_ascii=False)
print(len(d['objs']), 'elementos')
