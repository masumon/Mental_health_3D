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


def body():
    """A figure with no face, so that it is nobody and everybody, with the app's own brain and heart in it."""
    skin = mat('#4f9a8a', .45, .2)
    ball((0, .1, 1.02), (.50, .46, .60), skin)
    tube([(0, .14, .75), (0, .14, .1)], .20, skin)
    # Shoulders and chest: rings from the neck down.
    rings = [(.20, .19, .36), (.30, .22, .22), (.72, .30, .10), (.98, .36, -.12), (1.06, .38, -.42), (1.02, .38, -.80), (.98, .37, -1.0)]
    def chest(u, v):
        x = v * (len(rings) - 1); i = min(int(x), len(rings) - 2); t = x - i
        a, b, c, d = (rings[max(0, min(len(rings) - 1, i + j))] for j in (-1, 0, 1, 2))
        # A smooth line through all the rings.
        w, d, z = (.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t ** 2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in range(3))
        a = math.pi * u
        c, n = math.cos(a), math.sin(a)
        return (w * math.copysign(abs(n) ** .8, n), .14 - d * math.copysign(abs(c) ** .8, c), z)
    cloth(chest, skin, 96, 48, 0).modifiers.new('s', 'SUBSURF')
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


def face(colour, mouth):
    ball((0, 0, 0), (1, .82, 1), mat(colour, .5, .2, .15))
    dark = mat('#2c3a3a', .35)
    def on(x, z): return -.82 * math.sqrt(max(0, 1 - x * x - z * z))
    for s in (-1, 1): ball((s * .33, on(.33, .2) - .01, .2), (.095, .05, .125), dark)
    pts = [(x, z) for x, z in ((-.40 + .8 * t / 12, mouth(t / 6 - 1)) for t in range(13))]
    tube([(x, on(x, z) - .015, z) for x, z in pts], .05, dark)


THINGS = {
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
    turn, rise = {'body': (0, 8), 'well': (-10, 8), 'soso': (-10, 8), 'low': (-10, 8), 'app': (0, 24), 'lily': (0, 30), 'book': (0, 42)}.get(name, (-24, 20))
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
