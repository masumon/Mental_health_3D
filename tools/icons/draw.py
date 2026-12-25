"""The app's own small pictures, in one light and from one side. Blender 4.5, no outside file.

blender -b --factory-startup -P tools/icons/draw.py -- <folder with body.glb and brain.glb, plain> <out> <size> [name ...]
`node tools/icons/build.mjs` prepares the models, calls this and writes public/icons.
"""
import bpy, math, os, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

src, out, size, *only = sys.argv[sys.argv.index('--') + 1:]
size = int(size)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [*(x / 12.92 if x < .04045 else ((x + .055) / 1.055) ** 2.4 for x in c), 1]


def mat(colour, rough=.55, sheen=0.0, inner=0.0, tip=None):
    """`tip`: another colour toward the end of the uv."""
    m = bpy.data.materials.new(colour)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(colour)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Sheen Weight'].default_value = sheen
    b.inputs['Subsurface Weight'].default_value = inner
    b.inputs['Subsurface Radius'].default_value = (.2, .1, .08)
    if tip:
        uv, sep, ramp = n.new('ShaderNodeUVMap'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].color, ramp.color_ramp.elements[1].color = lin(colour), lin(tip)
        ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[1].position = .25, .95
        l.new(uv.outputs[0], sep.inputs[0]); l.new(sep.outputs[1], ramp.inputs[0]); l.new(ramp.outputs[0], b.inputs['Base Color'])
    return m


def put(o, m, smooth=True):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = smooth
    return o


def box(at, dim, m, round_=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    o = bpy.context.object; o.scale = dim
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('b', 'BEVEL'); b.width = round_; b.segments = 3
    return put(o, m, False)


def ball(at, dim, m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=64, ring_count=32, location=at)
    o = bpy.context.object; o.scale = dim
    return put(o, m)


def cloth(f, m, nu=24, nv=24, thick=.02):
    """A sheet: f(u, v) with u from -1 to 1 and v from 0 to 1."""
    pts = [f(-1 + 2 * i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    faces = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    me = bpy.data.meshes.new('s'); me.from_pydata(pts, [], faces)
    uv = me.uv_layers.new()
    for loop in me.loops:
        uv.data[loop.index].uv = ((loop.vertex_index % (nu + 1)) / nu, (loop.vertex_index // (nu + 1)) / nv)
    o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o)
    if thick:
        s = o.modifiers.new('t', 'SOLIDIFY'); s.thickness = thick; s.offset = 0
    return put(o, m)


def tube(points, r, m):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; c.use_fill_caps = True
    s = c.splines.new('NURBS'); s.points.add(len(points) - 1); s.use_endpoint_u = True; s.order_u = 3
    for p, q in zip(s.points, points): p.co = (*q, 1)
    o = bpy.data.objects.new('c', c); o.data.materials.append(m); bpy.context.collection.objects.link(o)
    return o


# ---- the things

def home():
    wall, tin, wood, light = mat('#f0dcb8'), mat('#c0684c', .45), mat('#6d4a35'), mat('#ffd98a')
    box((0, 0, .07), (2.3, 1.7, .14), mat('#a99b86'), .04)
    box((0, 0, .72), (1.9, 1.3, 1.2), wall, .03)
    # The gable under the roof.
    me = bpy.data.meshes.new('g'); y = .65
    me.from_pydata([(-.95, -y, 1.3), (-.95, y, 1.3), (-.95, 0, 2.0), (.95, -y, 1.3), (.95, y, 1.3), (.95, 0, 2.0)], [], [(0, 2, 1), (3, 4, 5), (0, 3, 5, 2), (1, 2, 5, 4)])
    o = bpy.data.objects.new('g', me); bpy.context.collection.objects.link(o); put(o, wall, False)
    # A roof of waved tin sheets.
    for s in (-1, 1):
        cloth(lambda u, v, s=s: (u * 1.22, s * v * 1.02, 2.12 - v * 1.02 + .028 * math.cos(u * 1.22 * 26)), tin, 160, 4, .05)
    tube([(-1.24, 0, 2.13), (1.24, 0, 2.13)], .07, mat('#a4533b', .45))
    box((-.3, -.66, .6), (.5, .08, .92), wood, .02)
    box((.48, -.66, .8), (.46, .08, .46), wood, .02)
    box((.48, -.69, .8), (.34, .06, .34), light, .01)
    box((.48, -.72, .8), (.04, .04, .36), wood, .005); box((.48, -.72, .8), (.36, .04, .04), wood, .005)


def book():
    paper, cover = mat('#fbf3e0', .7), mat('#3f8272', .4)
    def leaf(s, lift):
        return lambda u, v: (s * (v * 1.32), u * .92, lift + .30 * math.sin(min(1, v * 1.15) * math.pi * .78) * (1 - v * .35) + v * .10)
    for s in (-1, 1):
        cloth(lambda u, v, s=s: (s * v * 1.42, u * 1.0, .0 + v * .10), cover, 8, 20, .07)
        for k in range(5): cloth(leaf(s, .06 + k * .035), paper, 8, 40, .03)
        f = leaf(s, .235)
        for k in range(5):
            w = .62 if k < 4 else .36
            y = .55 - k * .27
            if s > 0 or k: tube([f(y / .92, .2 + t * w / 6) for t in range(7)], .022, mat('#8f9c92', .8))
        if s < 0: cloth(lambda u, v: Vector(f((.55 + u * .16) / .92, .25 + v * .5)) + Vector((0, 0, .012)), mat('#e9b85e', .6), 8, 12, .01)
    tube([(.02, .98, .33), (.03, 0, .33), (.05, -.95, .3), (.12, -1.22, .1)], .035, mat('#d98a72', .5))


def lily(pad=True):
    pale, green = mat('#e79ab4', .45, .3, .25, '#fff3f2'), mat('#4f9277', .4)
    if pad:
        def leaf(u, v):
            a = math.radians(-62 + u * 170); r = 1.42 * v
            return (math.sin(a) * r, -math.cos(a) * r, -.05 + .05 * v ** 6 + .012 * math.sin(a * 9) * v)
        cloth(leaf, green, 96, 16, .05)
    for ring, (count, long, wide, open_, z) in enumerate([(9, 1.28, .30, 72, .06), (9, 1.18, .29, 52, .12), (8, 1.04, .26, 33, .16), (6, .84, .21, 16, .18)]):
        for k in range(count):
            a = 2 * math.pi * (k + .5 * (ring % 2)) / count + .2
            tilt = math.radians(open_)
            def petal(u, v, a=a, tilt=tilt, long=long, wide=wide, z=z):
                w = wide * math.sin(math.pi * min(1, .10 + v * .9) ** .8) ** .75
                t = tilt * (1 - .42 * v)  # it curls up toward its tip
                r = .10 + long * v * math.sin(t); h = z + long * v * math.cos(t) + .22 * (u * w / wide) ** 2 * (.5 + .5 * math.cos(t))
                x = u * w
                return (math.cos(a) * r - math.sin(a) * x, math.sin(a) * r + math.cos(a) * x, h)
            cloth(petal, pale, 12, 20, .018)
    gold = mat('#f3b63f', .5)
    for k in range(26):
        a = k * 2.4; r = .05 + .17 * math.sqrt(k / 26)
        tube([(math.cos(a) * r * .6, math.sin(a) * r * .6, .2), (math.cos(a) * r, math.sin(a) * r, .62 - r * .4)], .03, gold)


def figure(skin, dress, x=0, y=0, k=1.0):
    """Head, neck, shoulders and chest of somebody with no face, at x and y, k times the size."""
    ball((x, y + .1 * k, 1.02 * k), (.50 * k, .46 * k, .60 * k), skin)
    tube([(x, y + .14 * k, .75 * k), (x, y + .14 * k, .1 * k)], .20 * k, skin)
    # Shoulders and chest: rings from the neck down.
    rings = [(.20, .19, .36), (.30, .22, .22), (.72, .30, .10), (.98, .36, -.12), (1.06, .38, -.42), (1.02, .38, -.80), (.98, .37, -1.0)]
    def chest(u, v):
        q = v * (len(rings) - 1); i = min(int(q), len(rings) - 2); t = q - i
        a, b, c, d = (rings[max(0, min(len(rings) - 1, i + j))] for j in (-1, 0, 1, 2))
        # A smooth line through all the rings.
        w, d, z = (.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t ** 2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in range(3))
        a = math.pi * u
        c, n = math.cos(a), math.sin(a)
        return (x + k * w * math.copysign(abs(n) ** .8, n), y + k * (.14 - d * math.copysign(abs(c) ** .8, c)), k * z)
    cloth(chest, dress, 96, 48, 0).modifiers.new('s', 'SUBSURF')


def body():
    """A figure with no face, so that it is nobody and everybody, with the app's own brain and heart in it."""
    skin = mat('#4f9a8a', .45, .2)
    figure(skin, skin)
    for f in ('body', 'brain'): bpy.ops.import_scene.gltf(filepath=os.path.join(src, f + '.glb'))
    heart = {'heart-ventricles': mat('#d9534a', .4), 'heart-atria': mat('#c4453f', .4)}
    brain = {'prefrontal', 'motor-sensory', 'parietal', 'temporal', 'occipital', 'cerebellum'}
    pink = mat('#f4b2a0', .5)
    for of, at, wide in ((brain, (0, -.34, 1.14), .74), (heart, (.10, -.36, -.42), .60)):
        got = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name.split('.')[0] in of]
        pts = [o.matrix_world @ v.co for o in got for v in o.data.vertices]
        lo = Vector(min(p[i] for p in pts) for i in range(3)); hi = Vector(max(p[i] for p in pts) for i in range(3)); k = wide / (hi.x - lo.x)
        for o in got:
            put(o, pink if of is brain else heart[o.name.split('.')[0]])
            for v in o.data.vertices:
                q = (o.matrix_world @ v.co - (lo + hi) / 2) * k
                v.co = Vector((q.x, q.y * .5, q.z)) + Vector(at)
            o.parent = None; o.matrix_world.identity(); o['mine'] = 1
    for o in list(bpy.context.scene.objects):
        if o.type == 'EMPTY' or (o.type == 'MESH' and not o.get('mine') and o.data.materials[:1] != [skin]): bpy.data.objects.remove(o)


def heart():
    """The app's own heart, with its great vessels cut short."""
    bpy.ops.import_scene.gltf(filepath=os.path.join(src, 'body.glb'))
    parts = {'heart-ventricles': mat('#d9534a', .35, 0, .1), 'heart-atria': mat('#b8403c', .4), 'great-arteries': mat('#e0705f', .4), 'pulmonary-arteries': mat('#5f86b8', .4), 'great-veins': mat('#54779f', .4), 'coronary-arteries': mat('#f0a08c', .4)}
    got = {o: o.name.split('.')[0] for o in bpy.context.scene.objects if o.type == 'MESH' and o.name.split('.')[0] in parts}
    pts = [o.matrix_world @ v.co for o, n in got.items() if n == 'heart-ventricles' or n == 'heart-atria' for v in o.data.vertices]
    lo = Vector(min(p[i] for p in pts) for i in range(3)); hi = Vector(max(p[i] for p in pts) for i in range(3)); mid = (lo + hi) / 2; tall = hi.z - lo.z
    import bmesh
    for o, n in got.items():
        put(o, parts[n])
        me = bmesh.new(); me.from_mesh(o.data)
        for v in me.verts: v.co = (o.matrix_world @ v.co - mid) / tall
        half = (hi - lo) / 2 / tall
        for at, no in (((0, 0, .5 + .34), (0, 0, 1)), ((0, 0, -half.z), (0, 0, -1)), ((half.x, 0, 0), (1, 0, 0)), ((-half.x, 0, 0), (-1, 0, 0))):
            bmesh.ops.bisect_plane(me, geom=me.verts[:] + me.edges[:] + me.faces[:], plane_co=at, plane_no=no, clear_outer=n not in ('heart-ventricles', 'heart-atria'))
        me.to_mesh(o.data); me.free()
        o.parent = None; o.matrix_world.identity()
        t = o.modifiers.new('t', 'SOLIDIFY'); t.thickness = .012
    for o in list(bpy.context.scene.objects):
        if o not in got: bpy.data.objects.remove(o)


def together():
    """Two people side by side, one a little nearer."""
    figure(mat('#c98a63', .5, .1, .1), mat('#e0a24e', .6, .2), .62, .5, .94)
    figure(mat('#b87850', .5, .1, .1), mat('#3f8f80', .6, .2), -.55, -.25)


def doctor():
    """A white coat and a stethoscope."""
    figure(mat('#b87850', .5, .1, .1), mat('#cddfe6', .6, .2))
    dark, tin = mat('#2f6f78', .35), mat('#c9d2d6', .25)
    tube([(-.27, .1, .30), (-.33, -.20, .12), (-.27, -.32, -.18), (-.08, -.40, -.42), (0, -.42, -.50)], .055, dark)
    tube([(.27, .1, .30), (.33, -.20, .12), (.27, -.32, -.18), (.08, -.40, -.42), (0, -.42, -.50)], .055, dark)
    tube([(0, -.42, -.48), (.02, -.44, -.66), (.22, -.44, -.78), (.40, -.42, -.62)], .055, dark)
    rod((.42, -.44, -.52), .17, .10, tin, 'y')
    rod((.42, -.50, -.52), .11, .04, dark, 'y')


def bubble(at, w, h, m, tail):
    x, y, z = at
    box(at, (w, .30, h), m, .14)
    me = bpy.data.meshes.new('t'); s = tail
    me.from_pydata([(x + s * w * .10, y - .13, z - h * .42), (x + s * w * .34, y - .13, z - h * .42), (x + s * w * .36, y - .05, z - h * .82), (x + s * w * .10, y + .13, z - h * .42), (x + s * w * .34, y + .13, z - h * .42)], [], [(0, 1, 2), (3, 4, 2), (0, 2, 3), (1, 4, 2), (0, 3, 4, 1)])
    o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); put(o, m, False)


def talk():
    """Two people's words."""
    bubble((.38, .25, .42), 1.45, .95, mat('#e9b85e', .45), 1)
    bubble((-.32, -.25, -.20), 1.55, 1.0, mat('#3f8f80', .4), -1)
    for x in (-.70, -.32, .06): ball((x, -.41, -.20), (.10, .05, .10), mat('#fbf3e0', .5))


def phone():
    """A telephone in the hand: the handset everyone knows from the sign."""
    m = mat('#3f8f80', .35)
    tube([(-.86, 0, .10), (-.70, 0, .46), (-.30, 0, .64), (.30, 0, .64), (.70, 0, .46), (.86, 0, .10)], .20, m)
    for s in (-1, 1):
        rod((s * .80, 0, .02), .34, .34, m)
        rod((s * .80, 0, -.18), .28, .10, mat('#24474b', .5))
    # Turned the way the sign for a call is.
    bpy.context.view_layer.update()
    turn = bpy.data.objects.new('turn', None); bpy.context.collection.objects.link(turn)
    for o in list(bpy.context.scene.objects):
        if o is not turn: o.parent = turn
    turn.rotation_euler = (0, math.radians(-125), 0)


def calendar():
    paper, red, tin = mat('#fbf3e0', .7), mat('#c0684c', .45), mat('#6f7f86', .3)
    box((0, 0, 0), (1.8, .28, 1.75), paper, .08)
    box((0, -.02, .66), (1.84, .32, .46), red, .08)
    for x in (-.48, .48): ring((x, -.02, .90), .15, .045, tin, 'x')
    for j in range(3):
        for i in range(4):
            on = (i, j) == (2, 1)
            box((-.60 + i * .40, -.15, .22 - j * .36), (.28 if on else .22, .06, .26 if on else .20), mat('#3f8f80' if on else '#c9bda3', .5), .03)


def face(colour, mouth):
    ball((0, 0, 0), (1, .82, 1), mat(colour, .5, .2, .15))
    dark = mat('#2c3a3a', .35)
    def on(x, z): return -.82 * math.sqrt(max(0, 1 - x * x - z * z))
    for s in (-1, 1): ball((s * .33, on(.33, .2) - .01, .2), (.095, .05, .125), dark)
    pts = [(x, z) for x, z in ((-.40 + .8 * t / 12, mouth(t / 6 - 1)) for t in range(13))]
    tube([(x, on(x, z) - .015, z) for x, z in pts], .05, dark)


# ---- familiar things that stand for what an organ does (src/content/examples.json)

def ring(at, r, thick, m, axis='y'):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=thick, major_segments=64, minor_segments=16, location=at, rotation={'y': (math.pi / 2, 0, 0), 'x': (0, math.pi / 2, 0), 'z': (0, 0, 0)}[axis])
    return put(bpy.context.object, m)


def rod(at, r, deep, m, axis='z', top=None):
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r, radius2=r if top is None else top, depth=deep, location=at, rotation={'z': (0, 0, 0), 'y': (math.pi / 2, 0, 0), 'x': (0, math.pi / 2, 0)}[axis])
    o = put(bpy.context.object, m)
    b = o.modifiers.new('b', 'BEVEL'); b.width = min(.03, deep / 4); b.segments = 3; b.limit_method = 'ANGLE'
    return o


def arc(at, r, m, a0, a1, thick=.045):
    tube([(at[0] + r * math.cos(a0 + (a1 - a0) * t / 12), at[1], at[2] + r * math.sin(a0 + (a1 - a0) * t / 12)) for t in range(13)], thick, m)


def car():
    paint, glass, dark, light, sound = mat('#c9584a', .3), mat('#bfe0e4', .15), mat('#2c3a3a', .6), mat('#ffd98a', .3), mat('#e9b85e', .4)
    box((0, 0, .52), (2.3, 1.0, .44), paint, .14)
    box((-.08, 0, .92), (1.24, .88, .46), paint, .17)
    box((-.08, -.42, .92), (1.0, .08, .28), glass, .05)
    box((-.10, -.45, .92), (.07, .06, .32), paint, .01)
    for x in (-.70, .70):
        rod((x, -.46, .30), .27, .2, dark, 'y'); rod((x, -.57, .30), .13, .04, mat('#d8dedc', .3), 'y')
        rod((x, .46, .30), .27, .2, dark, 'y')
    for x in (-1.14, 1.14): box((x, -.32, .58), (.08, .22, .14), light, .03)
    # A cat has just landed on the roof.
    fur = mat('#5b5148', .8)
    ball((-.12, -.05, 1.32), (.25, .15, .17), fur); ball((-.36, -.09, 1.47), (.125, .115, .115), fur)
    for s in (-1, 1): rod((-.36 + s * .065, -.09, 1.59), .045, .10, fur, 'z', .005)
    tube([(.10, -.05, 1.34), (.30, -.05, 1.42), (.30, -.05, 1.62), (.40, -.05, 1.70)], .035, fur)
    for x in (-.24, 0): tube([(x, -.12, 1.28), (x, -.14, 1.14)], .04, fur)
    for r in (.22, .40): arc((1.10, -.1, 1.02), r, sound, -.25, 1.35)
    for r in (.22, .40): arc((-1.10, -.1, 1.02), r, sound, math.pi - 1.35, math.pi + .25)


def pot():
    clay, metal, ash, steam = mat('#a9836a', .8), mat('#aab4b8', .25), mat('#4b4541', .9), mat('#e8f1f0', .6)
    metal.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = .55
    # The stove of earth, its mouth black: the fire is out.
    rod((0, 0, .26), 1.02, .52, clay, 'z', .86)
    ball((0, -.90, .24), (.34, .16, .22), ash)
    prof = [(.0, .50), (.45, .50), (.80, .66), (.95, .95), (.86, 1.24), (.66, 1.40), (.70, 1.48), (.84, 1.52)]
    def wall(u, v):
        x = v * (len(prof) - 1); i = min(int(x), len(prof) - 2); t = x - i
        r = prof[i][0] * (1 - t) + prof[i + 1][0] * t; z = prof[i][1] * (1 - t) + prof[i + 1][1] * t
        return (r * math.sin(math.pi * u), -r * math.cos(math.pi * u), z)
    cloth(wall, metal, 96, 42, .03).modifiers.new('s', 'SUBSURF')
    lid = ball((0, 0, 1.52), (.84, .84, .16), metal)
    rod((0, 0, 1.72), .10, .12, mat('#2c3a3a', .5))
    for k, x in enumerate((-.42, 0, .42)):
        z = 1.92 + (.10 if k == 1 else 0)
        tube([(x + .10 * math.sin(t * 1.25 + k), -.1, z + t * .11) for t in range(8)], .045, steam)


def phones():
    wall, roof, line = mat('#f0dcb8'), (mat('#c0684c', .45), mat('#3f8272', .45)), mat('#e9b85e', .4)
    dark, light = mat('#2c3a3a', .4), mat('#bfe0e4', .2)
    for s, r in ((-1, roof[0]), (1, roof[1])):
        x = s * .98
        box((x, 0, .42), (.92, .8, .84), wall, .03)
        for t in (-1, 1): cloth(lambda u, v, t=t: (x + t * v * .58, u * .52, 1.24 - v * .42), r, 8, 6, .06)
        # A telephone in each window.
        box((x, -.42, .46), (.46, .06, .58), dark, .07); box((x, -.455, .49), (.36, .03, .40), light, .03)
    for z, s in ((1.52, 1), (1.78, -1)):
        pts = [(-.80 + 1.6 * t / 12, -.1, z + .20 * math.sin(math.pi * t / 12)) for t in range(13)]
        tube(pts, .05, line)
        a = Vector(pts[-1] if s > 0 else pts[0]); b = Vector(pts[-2] if s > 0 else pts[1]); d = (a - b).normalized()
        up = Vector((-d.z, 0, d.x))
        for k in (-1, 1): tube([tuple(a + d * .04), tuple(a - d * .20 + up * .17 * k)], .05, line)


def brake():
    steel, grip, lever = mat('#c9d2d4', .25), mat('#3a4746', .7), mat('#e9b85e', .35)
    steel.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = .5
    tube([(-1.25, 0, .35), (-.6, 0, .52), (0, 0, .30), (.6, 0, .52), (1.25, 0, .35)], .075, steel)
    rod((0, 0, -.05), .10, .7, steel)
    for s in (-1, 1):
        tube([(s * .78, 0, .485), (s * 1.02, 0, .425), (s * 1.30, 0, .345)], .135, grip)
        tube([(s * .52, -.10, .46), (s * .70, -.34, .36), (s * 1.0, -.40, .26), (s * 1.26, -.42, .18)], .055, lever)
        tube([(s * .50, -.06, .44), (s * .34, -.12, .05), (s * .08, -.10, -.30)], .025, mat('#2c3a3a', .5))
    ball((0, -.13, .34), (.17, .10, .17), mat('#ffd98a', .3))


def rickshaw():
    hood, frame, seat, dark = mat('#c9584a', .5), mat('#3f8272', .35), mat('#e9b85e', .5), mat('#2c3a3a', .6)
    for x, y in ((-.72, -.42), (-.72, .42), (.98, 0)):
        ring((x, y, .42), .40, .045, dark); rod((x, y, .42), .06, .14, frame, 'y')
        for k in range(6):
            a = k * math.pi / 6; tube([(x - .38 * math.cos(a), y, .42 - .38 * math.sin(a)), (x + .38 * math.cos(a), y, .42 + .38 * math.sin(a))], .012, mat('#c9d2d4', .3))
    box((-.66, 0, .80), (.62, .84, .16), seat, .05); box((-.95, 0, 1.06), (.12, .84, .44), seat, .05)
    # The hood, open to the front, with its ribs.
    def cover(u, v):
        a = math.radians(188 - v * 118)
        return (-.62 + .64 * math.cos(a), u * .46, 1.10 + .70 * math.sin(a))
    cloth(cover, hood, 8, 32, .04)
    for v in (0, .33, .66, 1): tube([(cover(-1, v)[0], u * .48, cover(-1, v)[2] + .02) for u in (-1, 0, 1)], .03, seat)
    tube([(-.72, 0, .42), (.10, 0, .46), (.52, 0, .90)], .045, frame); tube([(.10, 0, .46), (.80, 0, .98)], .045, frame); tube([(.98, 0, .42), (.80, 0, 1.04)], .045, frame)
    box((.42, 0, .98), (.30, .18, .08), dark, .03); tube([(.78, -.30, 1.10), (.80, 0, 1.06), (.78, .30, 1.10)], .035, dark)


def wheel():
    dark, steel, road = mat('#33413f', .5), mat('#c9d2d4', .3), mat('#ffd98a', .4)
    ring((0, 0, 0), .92, .11, dark)
    for a in (-.15, math.pi + .15, -math.pi / 2): tube([(.18 * math.cos(a), -.02, .18 * math.sin(a)), (.86 * math.cos(a), 0, .86 * math.sin(a))], .085, steel)
    rod((0, -.04, 0), .27, .16, dark, 'y')
    ball((0, -.13, 0), (.13, .05, .13), road)
    skin, sleeve = mat('#a8714f', .5, .1, .2), mat('#4f9277', .7)
    for s in (-1, 1):
        a = math.pi / 2 - s * 1.05; x, z = .92 * math.cos(a), .92 * math.sin(a)
        ball((x, -.07, z), (.19, .17, .21), skin)
        for k in range(4): ball((x + s * (.05 - k * .012), -.19, z + .12 - k * .075), (.105, .06, .045), skin)
        tube([(x + s * .10, .02, z - .12), (x + s * .26, .10, z - .62), (x + s * .20, .16, z - 1.02)], .15, sleeve)


THINGS = {
    'like-alarm': car, 'like-pot': pot, 'like-phone': phones, 'like-brake': brake, 'like-run': rickshaw, 'like-driver': wheel,
    'heart': heart, 'together': together, 'doctor': doctor, 'talk': talk, 'phone': phone, 'calendar': calendar,
    'home': home, 'body': body, 'book': book, 'lily': lily,
    'well': lambda: face('#9ccfae', lambda t: -.44 + .20 * t * t),
    'soso': lambda: face('#efcb85', lambda t: -.34),
    'low': lambda: face('#a9b9dc', lambda t: -.28 - .13 * t * t),
    'app': lambda: lily(False),
}


def lights():
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.92, .97, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .68
    for at, power, wide, colour in (((-3, -4, 5), 320, 3, (1, .95, .86)), ((4, -2, 2), 90, 4, (.85, .95, 1)), ((1, 4, 4), 200, 3, (1, 1, 1))):
        a = bpy.data.lights.new('a', 'AREA'); a.energy = power; a.size = wide; a.color = colour
        o = bpy.data.objects.new('a', a); o.location = at; o.rotation_euler = (-Vector(at)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)


for name in only or THINGS:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    THINGS[name]()
    bpy.context.view_layer.update()
    meshes = [o for o in s.objects if o.type in ('MESH', 'CURVE')]
    deps = bpy.context.evaluated_depsgraph_get()
    pts = [o.matrix_world @ v.co for o in meshes for v in o.evaluated_get(deps).to_mesh().vertices]
    lo = Vector(min(p[i] for p in pts) for i in range(3)); hi = Vector(max(p[i] for p in pts) for i in range(3))
    # Everything is brought to the same size, so that the light is the same too.
    k = 2 / max(hi - lo); mid = (lo + hi) / 2
    root = bpy.data.objects.new('root', None); s.collection.objects.link(root)
    for o in s.objects:
        if o.parent is None and o is not root: o.parent = root
    root.scale = (k, k, k); root.location = -mid * k
    lights()
    turn, rise = {'body': (0, 8), 'heart': (0, 6), 'together': (0, 8), 'doctor': (0, 6), 'talk': (-14, 12), 'phone': (-10, 10), 'calendar': (-18, 12), 'well': (-10, 8), 'soso': (-10, 8), 'low': (-10, 8), 'app': (0, 24), 'lily': (0, 30), 'book': (0, 42), 'like-driver': (0, 6), 'like-phone': (0, 14), 'like-brake': (0, 28)}.get(name, (-24, 20))
    a, e = math.radians(turn), math.radians(rise)
    away = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(cam); s.camera = cam
    cam.location = away * 10; cam.rotation_euler = (-away).to_track_quat('-Z', 'Y').to_euler(); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2
    s.render.resolution_x = s.render.resolution_y = size
    bpy.context.view_layer.update()
    seen = [world_to_camera_view(s, cam, (p - mid) * k) for p in pts]
    x0, x1, y0, y1 = min(p.x for p in seen), max(p.x for p in seen), min(p.y for p in seen), max(p.y for p in seen)
    q = cam.matrix_world.to_quaternion()
    cam.location += q @ Vector(((x0 + x1 - 1), (y0 + y1 - 1), 0))
    cam.data.ortho_scale = 2 * max(x1 - x0, y1 - y0) * 1.03
    s.render.engine = 'CYCLES'; s.cycles.samples = 48; s.cycles.use_denoising = True
    s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'
    s.render.threads_mode = 'FIXED'; s.render.threads = max(2, (os.cpu_count() or 4) - 2)
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.render.filepath = os.path.join(out, name + '.png')
    bpy.ops.render.render(write_still=True)
