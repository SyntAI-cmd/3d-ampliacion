"""v5: corrige errores de v4 y completa la planta según los criterios de una planta de faena avícola."""
import json
d = json.load(open('datos/ampliacion-de-planta-v4.json'))
O = {o['id']: o for o in d['objs']}
def caja(id, x0, y0, x1, y1, **k):
    o = O[id]; o['x'] = round((x0 + x1) / 2, 3); o['y'] = round((y0 + y1) / 2, 3)
    if abs(o['rot']) % 180 == 90: o['w'], o['h'] = round(y1 - y0, 3), round(x1 - x0, 3)
    else: o['w'], o['h'] = round(x1 - x0, 3), round(y1 - y0, 3)
    o.update(k)
n = [0]
def nuevo(tipo, x, y, w, h, nombre, **k):
    n[0] += 1; o = dict(id=f'v5-{n[0]:03d}', tipo=tipo, x=x, y=y, w=w, h=h, rot=0, nivel='PB', nombre=nombre); o.update(k); d['objs'].append(o); O[o['id']] = o; return o
def B(tipo, x0, y0, x1, y1, nombre, **k): return nuevo(tipo, round((x0 + x1) / 2, 3), round((y0 + y1) / 2, 3), round(x1 - x0, 3), round(y1 - y0, 3), nombre, **k)

# 1. Árboles sobre el pavimento: la hilera del estacionamiento pisaba playón, ramal, alero y calle sur
caja('e4ckbnf', 132.0, 13.75, 135.0, 101.65, nombre='Álamos del estacionamiento')
# 2. Salones de uso a definir, completados según los sectores de una planta de faena
caja('e4227q6', 2.2, -1.7, 10.2, 12.0, nombre='Depósito de insumos y envases', c='--z-play', notas='Envases, film, etiquetas y cajas. Ingreso desde el exterior, sin pasar por producción.')
B('sala', 2.2, 12.0, 10.2, 27.25, 'Taller de mantenimiento', c='--z-play', alto=5)
caja('e3ywru2', 12.2, 27.25, 18.2, 42.25, nombre='Filtro sanitario', c='--z-acc', alto=3.5, notas='Lavabotas, lavamanos a pedal y cambio de calzado entre vestuarios y producción.')
B('sala', 18.2, 27.25, 29.0, 42.25, 'Comedor del personal', c='--z-acc', alto=3.5)
caja('e3yl311', 29.0, 27.25, 38.0, 42.25, nombre='Menudencias', c='--z-lav', alto=5, notas='Hígado, corazón y molleja: limpieza, enfriado y envasado separados de las canales.')
B('sala', 38.0, 27.25, 44.7, 42.25, 'Laboratorio e inspección veterinaria', c='--z-frio', alto=3.5, notas='Oficina de la inspección sanitaria y laboratorio de control de calidad.')
caja('e40hij3', -0.5, 27.25, 12.2, 34.75, nombre='Vestuario hombres')
caja('e41ccp5', -0.5, 34.75, 12.2, 42.25, nombre='Vestuario mujeres')
O['v2-022']['nombre'] = 'Baños de planta'
O['e440dq8']['nombre'] = 'Oficinas · administración'
O['e43q397']['nombre'] = 'Oficinas · producción y calidad'
# 3. Subproductos aislados de lo comestible: se separan de la sala de máquinas
B('sala', 12.2, 67.75, 23.5, 75.75, 'Subproductos y decomisos', c='--z-acc', alto=5, notas='Plumas, sangre, vísceras no comestibles y decomisos. Salida directa al exterior.')
caja('v2-021', 23.5, 67.75, 35.7, 75.75)
O['v2-080'].update(x=29.6, y=71.75)
O['v2-009']['notas'] = 'Recepción, colgado en noria, aturdido y sangrado: techado, piso impermeable y baja luz.'
O['v2-010']['notas'] = 'Zona intermedia: escaldado y desplume, separada del sangrado y del eviscerado.'
# 4. Zona limpia completa: escurrido y clasificación antes del trozado
nuevo('cinta', 56.5, 49.75, 6, .9, 'Escurridor')
nuevo('maquina', 63.6, 49.75, 4, 2, 'Clasificadora por peso', c='--z-lav', alto=1.6)
nuevo('chiller', 47.0, 56.0, 4, 1.6, 'Chiller de menudencias', alto=1.4)
nuevo('flecha', 60.0, 46.7, 5, .8, 'Clasificación → trozado', rot=-90, c='--f1')
# 5. Trozado y envasado equipado
nuevo('maquina', 58.5, 34.5, 3, 1.6, 'Envasadora', c='--z-frio', alto=1.7)
nuevo('balanza_mesa', 47.3, 37.0, .8, .6, 'Balanza de mesa')
# 6. Puertas entre los sectores nuevos
for x, y, r, nom, c in [(15.2, 42.25, 0, 'Filtro → zona sucia', '--z-acc'), (12.2, 31.0, 90, 'Vestuarios → filtro', '--z-acc'), (33.5, 42.25, 0, 'Menudencias → zona limpia', '--z-lav'), (41.3, 42.25, 0, 'Laboratorio → zona limpia', '--z-frio'), (18.0, 67.75, 0, 'Zona sucia → subproductos', '--z-acc'), (17.8, 75.75, 0, 'Salida de subproductos', '--z-acc'), (6.2, 12.0, 0, 'Depósito → taller', '--z-play'), (23.6, 27.25, 0, 'Ingreso al comedor', '--z-acc')]:
    nuevo('porton', x, y, 2.0 if 'Salida' not in nom else 3.0, .35, nom, rot=r, c=c, alto=2.6)
# 7. Accesos a las oficinas en planta alta
nuevo('escalera', 23.0, 28.0, 7.5, 1.3, 'Escalera a oficinas de administración', alto=5.6)
nuevo('escalera', 54.0, 30.2, 8.5, 1.4, 'Escalera exterior a producción y calidad', alto=5.6)
# 8. Servicios exteriores
nuevo('tanque', 16.0, 6.0, 3.2, 3.2, 'Tanque de agua elevado', alto=12)
nuevo('maquina', 104.0, 12.0, 4.0, 1.6, 'Grupo electrógeno', c='--z-play', alto=2.2)
for i, x in enumerate([75.0, 79.5, 84.0, 88.5]): nuevo('compresor', x, 88.9, 3.0, 1.4, f'Condensadora {i + 1}', alto=1.6)
B('zona', 14.0, 90.8, 46.0, 95.6, 'Tratamiento de efluentes', c='--f4')
nuevo('pileta', 19.0, 93.2, 7.0, 3.6, 'Desbaste y cámara desgrasadora')
nuevo('pileta', 28.5, 93.2, 8.0, 3.6, 'Pileta de sedimentación')
nuevo('pileta', 38.5, 93.2, 8.0, 3.6, 'Pileta de flotación y aireación')
caja('v2-151', -0.5, 87.8, 101.7, 88.4)
# 9. Ingreso: control, desinfección de camiones y báscula
nuevo('garita', 105.6, 0.2, 3.2, 3.2, 'Garita de control de acceso', alto=2.8)
nuevo('arco', 111.5, 4.5, 4.75, 1.2, 'Arco sanitario de desinfección', alto=4.5)
nuevo('bascula', 111.5, 16.0, 16, 3.4, 'Báscula de camiones', rot=90)
O['v2-123'].update(y=-12.0)
# 10. Camión de aves vivas bajo el alero de descarga, y autos en el estacionamiento
nuevo('camion', -3.9, 60.0, 8.2, 2.5, 'Camión de aves vivas', rot=90, alto=3.8)
cols = ['#e9ecee', '#4f6e64', '#7c8790', '#b11e22', '#2b3640', '#c9c6c0', '#5a7690', '#e9ecee']
k = 0
for y in range(18, 98, 5):
    for x in (120.3, 127.4):
        if (k * 7) % 10 < 6: nuevo('auto', x, y + .25, 4.3, 1.8, 'Auto', c=cols[k % len(cols)], alto=1.5)
        k += 1
# 11. El supervisor de planta alta estaba fuera de la oficina, parado sobre el techo de balanzas
O['v2-137'].update(x=88.0, y=29.6, rot=90)
d['objs'] = [o for o in d['objs'] if o['id'] in O]
json.dump(d, open('datos/ampliacion-de-planta-v5.json', 'w'), ensure_ascii=False)
print(len(d['objs']), 'elementos')
