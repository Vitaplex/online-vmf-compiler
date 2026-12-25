export const compileErrorDefinitions = [
    {
        "id": 12,
        "title": "The command failed. Windows reported the error: The system cannot find the file specified.",
        "category": "compile",
        "pattern": "The\\s+command\\s+failed\\.\\s+Windows\\s+reported\\s+the\\s+error\\:\\s+The\\s+system\\s+cannot\\s+find\\s+the\\s+file\\s+specified\\."
    },
    {
        "id": 13,
        "title": "Error opening mapname.bsp",
        "category": "compile",
        "pattern": "Error\\s+opening\\s+mapname\\.bsp"
    },
    {
        "id": 14,
        "title": "Compiling takes too long",
        "category": "compile",
        "pattern": "Compiling\\s+takes\\s+too\\s+long"
    },
    {
        "id": 15,
        "title": "Memory leak: mempool blocks left in memory: [number]",
        "category": "vbsp",
        "pattern": "Memory\\s+leak\\:\\s+mempool\\s+blocks\\s+left\\s+in\\s+memory\\:\\s+([\\d\\.,-]+)"
    },
    {
        "id": 16,
        "title": "Brush [brush-id]: WARNING, microbrush",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+WARNING,\\s+microbrush"
    },
    {
        "id": 17,
        "title": "Error: displacement found on a(n) [entity-type] entity - not supported",
        "category": "vbsp",
        "pattern": "Error\\:\\s+displacement\\s+found\\s+on\\s+a\\(n\\)\\s+([\\w\\/\\\\_\\-\\.]+)\\s+entity\\s+\\-\\s+not\\s+supported"
    },
    {
        "id": 18,
        "title": "HashVec: point outside valid range",
        "category": "vbsp",
        "pattern": "HashVec\\:\\s+point\\s+outside\\s+valid\\s+range"
    },
    {
        "id": 19,
        "title": "make_triangles:calc_triangle_representation: Cannot convert",
        "category": "vbsp",
        "pattern": "make_triangles\\:calc_triangle_representation\\:\\s+Cannot\\s+convert"
    },
    {
        "id": 20,
        "title": "Error: material [texture] doesn't have a $bottommaterial",
        "category": "vbsp",
        "pattern": "Error\\:\\s+material\\s+([\\w\\/\\\\_\\-\\.]+)\\s+doesn't\\s+have\\s+a\\s+\\$bottommaterial"
    },
    {
        "id": 21,
        "title": "Face List Count >= OVERLAY_BSP_FACE_COUNT",
        "category": "vbsp",
        "pattern": "Face\\s+List\\s+Count\\s+\\>\\=\\s+OVERLAY_BSP_FACE_COUNT"
    },
    {
        "id": 22,
        "title": "Brush [brush-id]: FloatPlane: bad normal Side [brushside-id] Texture: [texture]",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+FloatPlane\\:\\s+bad\\s+normal\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 23,
        "title": "Brush [brush-id]: no visible sides on brush",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+no\\s+visible\\s+sides\\s+on\\s+brush"
    },
    {
        "id": 24,
        "title": "Brush [brush-id] : bounds out of range",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\s+\\:\\s+bounds\\s+out\\s+of\\s+range"
    },
    {
        "id": 25,
        "title": "Error loading studio model \"\"!",
        "category": "vbsp",
        "pattern": "Error\\s+loading\\s+studio\\s+model\\s+\"\"\\!"
    },
    {
        "id": 26,
        "title": "brush [brush-id] , side [brushside-id]: duplicate plane",
        "category": "vbsp",
        "pattern": "brush\\s+([\\d\\.,-]+)\\s+,\\s+side\\s+([\\d\\.,-]+)\\:\\s+duplicate\\s+plane"
    },
    {
        "id": 27,
        "title": "Degenerate Triangle",
        "category": "vbsp",
        "pattern": "Degenerate\\s+Triangle"
    },
    {
        "id": 28,
        "title": "Warning: node without a volume",
        "category": "vbsp",
        "pattern": "Warning\\:\\s+node\\s+without\\s+a\\s+volume"
    },
    {
        "id": 29,
        "title": "Warning: node with unbounded volume",
        "category": "vbsp",
        "pattern": "Warning\\:\\s+node\\s+with\\s+unbounded\\s+volume"
    },
    {
        "id": 30,
        "title": "brush [brush-id]: origin brushes not allowed in world",
        "category": "vbsp",
        "pattern": "brush\\s+([\\d\\.,-]+)\\:\\s+origin\\s+brushes\\s+not\\s+allowed\\s+in\\s+world"
    },
    {
        "id": 31,
        "title": "Multiple references for cubemap on texture [texture]!!!",
        "category": "vbsp",
        "pattern": "Multiple\\s+references\\s+for\\s+cubemap\\s+on\\s+texture\\s+([\\w\\/\\\\_\\-\\.]+)\\!\\!\\!"
    },
    {
        "id": 32,
        "title": "NODRAW on terrain surface!",
        "category": "vbsp",
        "pattern": "NODRAW\\s+on\\s+terrain\\s+surface\\!"
    },
    {
        "id": 33,
        "title": "Map has too many texinfos (has [number], can have at most 12288)",
        "category": "vbsp",
        "pattern": "Map\\s+has\\s+too\\s+many\\s+texinfos\\s+\\(has\\s+([\\d\\.,-]+),\\s+can\\s+have\\s+at\\s+most\\s+12288\\)"
    },
    {
        "id": 34,
        "title": "Brush [brush-id]: MAX_MAP_BRUSHSIDES",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+MAX_MAP_BRUSHSIDES"
    },
    {
        "id": 35,
        "title": "Static prop [model] outside the map ([x], [y], [z])",
        "category": "vbsp",
        "pattern": "Static\\s+prop\\s+([\\w\\/\\\\_\\-\\.]+)\\s+outside\\s+the\\s+map\\s+\\(([\\d\\.,-]+),\\s+([\\d\\.,-]+),\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 36,
        "title": "**** leaked ****",
        "category": "vbsp",
        "pattern": "\\*\\*\\*\\*\\s+leaked\\s+\\*\\*\\*\\*"
    },
    {
        "id": 37,
        "title": "Too many t-junctions to fix up! ([number] prims, max [maximum] :: [x] indices, max [y])",
        "category": "vbsp",
        "pattern": "Too\\s+many\\s+t\\-junctions\\s+to\\s+fix\\s+up\\!\\s+\\(([\\d\\.,-]+)\\s+prims,\\s+max\\s+([\\d\\.,-]+)\\s+\\:\\:\\s+([\\d\\.,-]+)\\s+indices,\\s+max\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 38,
        "title": "prop_physics at [x] [y] [z] uses model [model], which has no propdata which means it must be used on a prop_static. DELETED.",
        "category": "vbsp",
        "pattern": "prop_physics\\s+at\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+uses\\s+model\\s+([\\w\\/\\\\_\\-\\.]+),\\s+which\\s+has\\s+no\\s+propdata\\s+which\\s+means\\s+it\\s+must\\s+be\\s+used\\s+on\\s+a\\s+prop_static\\.\\s+DELETED\\."
    },
    {
        "id": 39,
        "title": "Material glass/glasswindowbreak070b is depending on itself through materialvar $crackmaterial!",
        "category": "vbsp",
        "pattern": "Material\\s+glass\\/glasswindowbreak070b\\s+is\\s+depending\\s+on\\s+itself\\s+through\\s+materialvar\\s+\\$crackmaterial\\!"
    },
    {
        "id": 40,
        "title": "Too many portal verts",
        "category": "vbsp",
        "pattern": "Too\\s+many\\s+portal\\s+verts"
    },
    {
        "id": 41,
        "title": "Overlay at [x] [y] [z] has invalid render order ([number])",
        "category": "vbsp",
        "pattern": "Overlay\\s+at\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+has\\s+invalid\\s+render\\s+order\\s+\\(([\\d\\.,-]+)\\)"
    },
    {
        "id": 42,
        "title": "Brush [brush-id]: MAX_MAP_PLANES Side [brushside-id] Texture: Not a Parse error!",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+MAX_MAP_PLANES\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+Not\\s+a\\s+Parse\\s+error\\!"
    },
    {
        "id": 43,
        "title": "Trying to create a non-quad displacement!",
        "category": "vbsp",
        "pattern": "Trying\\s+to\\s+create\\s+a\\s+non\\-quad\\s+displacement\\!"
    },
    {
        "id": 44,
        "title": "Error! entity sky_camera in solid volume!",
        "category": "vbsp",
        "pattern": "Error\\!\\s+entity\\s+sky_camera\\s+in\\s+solid\\s+volume\\!"
    },
    {
        "id": 45,
        "title": "Brush [brush-id]: areaportal brush doesn't touch two areas",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+areaportal\\s+brush\\s+doesn't\\s+touch\\s+two\\s+areas"
    },
    {
        "id": 46,
        "title": "numvertexes == MAX_MAP_VERTS",
        "category": "vbsp",
        "pattern": "numvertexes\\s+\\=\\=\\s+MAX_MAP_VERTS"
    },
    {
        "id": 47,
        "title": "Entity [entity-type] ([x] [y] [z]) leaked!",
        "category": "vbsp",
        "pattern": "Entity\\s+([\\w\\/\\\\_\\-\\.]+)\\s+\\(([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\)\\s+leaked\\!"
    },
    {
        "id": 48,
        "title": "MAX_MAP_MODELS",
        "category": "vbsp",
        "pattern": "MAX_MAP_MODELS"
    },
    {
        "id": 49,
        "title": "Can't load skybox file [texture] to build the default cubemap!",
        "category": "vbsp",
        "pattern": "Can't\\s+load\\s+skybox\\s+file\\s+([\\w\\/\\\\_\\-\\.]+)\\s+to\\s+build\\s+the\\s+default\\s+cubemap\\!"
    },
    {
        "id": 50,
        "title": "No such variable \"$hdrbasetexture\" for material \"[texture]\"",
        "category": "vbsp",
        "pattern": "No\\s+such\\s+variable\\s+\"\\$hdrbasetexture\"\\s+for\\s+material\\s+\"([\\w\\/\\\\_\\-\\.]+)\""
    },
    {
        "id": 52,
        "title": "Brush [brush-id]: ParseDispInfoChunk: nummapdispinfo > MAX_MAP_DISPINFO Side [brushside-id] Texture: [texture]",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+ParseDispInfoChunk\\:\\s+nummapdispinfo\\s+\\>\\s+MAX_MAP_DISPINFO\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 53,
        "title": "bmodel [number] has no head node (class '[entity-type]', targetname '[entity-name]')",
        "category": "vbsp",
        "pattern": "bmodel\\s+([\\d\\.,-]+)\\s+has\\s+no\\s+head\\s+node\\s+\\(class\\s+'([\\w\\/\\\\_\\-\\.]+)',\\s+targetname\\s+'([\\w\\/\\\\_\\-\\.]*)'\\)"
    },
    {
        "id": 54,
        "title": "WARNING: areaportal entity [entity-id] (brush [brush-id]) touches > 2 areas",
        "category": "vbsp",
        "pattern": "WARNING\\:\\s+areaportal\\s+entity\\s+([\\d\\.,-]+)\\s+\\(brush\\s+([\\d\\.,-]+)\\)\\s+touches\\s+\\>\\s+2\\s+areas"
    },
    {
        "id": 55,
        "title": "Error! Too many detail props emitted on this map!",
        "category": "vbsp",
        "pattern": "Error\\!\\s+Too\\s+many\\s+detail\\s+props\\s+emitted\\s+on\\s+this\\s+map\\!"
    },
    {
        "id": 56,
        "title": "Material [texture] uses unknown detail object type [model]! ",
        "category": "vbsp",
        "pattern": "Material\\s+([\\w\\/\\\\_\\-\\.]+)\\s+uses\\s+unknown\\s+detail\\s+object\\s+type\\s+([\\w\\/\\\\_\\-\\.]+)\\!\\s+"
    },
    {
        "id": 57,
        "title": "Find Visible Detail Sides...Bad detail brush side",
        "category": "vbsp",
        "pattern": "Find\\s+Visible\\s+Detail\\s+Sides\\.\\.\\.Bad\\s+detail\\s+brush\\s+side"
    },
    {
        "id": 58,
        "title": "FindPortalSide: Couldn't find a good match for which brush to assign to a portal near ([x] [y] [z])",
        "category": "vbsp",
        "pattern": "FindPortalSide\\:\\s+Couldn't\\s+find\\s+a\\s+good\\s+match\\s+for\\s+which\\s+brush\\s+to\\s+assign\\s+to\\s+a\\s+portal\\s+near\\s+\\(([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 59,
        "title": "Occluder \"[entity-name]\" straddles multiple areas. This is invalid!",
        "category": "vbsp",
        "pattern": "Occluder\\s+\"([\\w\\/\\\\_\\-\\.]*)\"\\s+straddles\\s+multiple\\s+areas\\.\\s+This\\s+is\\s+invalid\\!"
    },
    {
        "id": 60,
        "title": "Entity [entity-id]: func_areaportal can only be a single brush",
        "category": "vbsp",
        "pattern": "Entity\\s+([\\d\\.,-]+)\\:\\s+func_areaportal\\s+can\\s+only\\s+be\\s+a\\s+single\\s+brush"
    },
    {
        "id": 61,
        "title": "Error! prop_static using model \"[model]\", which must be used on a dynamic entity (i.e. prop_physics). Deleted.",
        "category": "vbsp",
        "pattern": "Error\\!\\s+prop_static\\s+using\\s+model\\s+\"([\\w\\/\\\\_\\-\\.]+)\",\\s+which\\s+must\\s+be\\s+used\\s+on\\s+a\\s+dynamic\\s+entity\\s+\\(i\\.e\\.\\s+prop_physics\\)\\.\\s+Deleted\\."
    },
    {
        "id": 62,
        "title": "Error loading studio model \"[model]\"!",
        "category": "vbsp",
        "pattern": "Error\\s+loading\\s+studio\\s+model\\s+\"([\\w\\/\\\\_\\-\\.]+)\"\\!"
    },
    {
        "id": 63,
        "title": "Brush [brush-id]: nummapbrushes == MAX_MAP_BRUSHES Side [brushside-id] Texture: [texture]",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+nummapbrushes\\s+\\=\\=\\s+MAX_MAP_BRUSHES\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 64,
        "title": "vbsp crashes upon building physics collision data",
        "category": "vbsp",
        "pattern": "vbsp\\s+crashes\\s+upon\\s+building\\s+physics\\s+collision\\s+data"
    },
    {
        "id": 65,
        "title": "Overlay touching too many faces (touching [number], max 64) Overlay [texture] at [x] [y] [z]",
        "category": "vbsp",
        "pattern": "Overlay\\s+touching\\s+too\\s+many\\s+faces\\s+\\(touching\\s+([\\d\\.,-]+),\\s+max\\s+64\\)\\s+Overlay\\s+([\\w\\/\\\\_\\-\\.]+)\\s+at\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)"
    },
    {
        "id": 154,
        "title": "KeyValues Error: RecursiveLoadFromBuffer:  got [char] in key in file [filename]",
        "category": "vbsp",
        "pattern": "KeyValues\\s+Error\\:\\s+RecursiveLoadFromBuffer\\:\\s+got\\s+.\\s+in\\s+key\\s+in\\s+file\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 155,
        "title": "Warning: overflowed [number] displacement corner-neighbor lists.",
        "category": "vbsp",
        "pattern": "Warning\\:\\s+overflowed\\s+([\\d\\.,-]+)\\s+displacement\\s+corner\\-neighbor\\s+lists\\."
    },
    {
        "id": 156,
        "title": "Found a displacement edge abutting multiple other edges",
        "category": "vbsp",
        "pattern": "Found\\s+a\\s+displacement\\s+edge\\s+abutting\\s+multiple\\s+other\\s+edges"
    },
    {
        "id": 157,
        "title": "Brush [brush-id]: MAX_MAP_PLANES Side [brushside-id] Texture: [texture]",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+MAX_MAP_PLANES\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 158,
        "title": "KeyValues Error: RecursiveLoadFromBuffer: got EOF instead of keyname in file [filename]",
        "category": "vbsp",
        "pattern": "KeyValues\\s+Error\\:\\s+RecursiveLoadFromBuffer\\:\\s+got\\s+EOF\\s+instead\\s+of\\s+keyname\\s+in\\s+file\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 159,
        "title": "Brush [brush-id]: num_entities == MAX_MAP_ENTITIES Side [brushside-id] Texture: [texture]",
        "category": "vbsp",
        "pattern": "Brush\\s+([\\d\\.,-]+)\\:\\s+num_entities\\s+\\=\\=\\s+MAX_MAP_ENTITIES\\s+Side\\s+([\\d\\.,-]+)\\s+Texture\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 160,
        "title": "Material \"[texture]\" not found",
        "category": "vbsp",
        "pattern": "Material\\s+\"([\\w\\/\\\\_\\-\\.]+)\"\\s+not\\s+found"
    },
    {
        "id": 161,
        "title": "Material not found!: [texture]",
        "category": "vbsp",
        "pattern": "Material\\s+not\\s+found\\!\\:\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 162,
        "title": "Too many t-junctions to fix up!",
        "category": "vbsp",
        "pattern": "Too\\s+many\\s+t\\-junctions\\s+to\\s+fix\\s+up\\!"
    },
    {
        "id": 164,
        "title": "Displacement [number] has bad geometry near [x] [y] [z] Can't compile displacement physics, exiting. Texture is [texture]",
        "category": "vbsp",
        "pattern": "Displacement\\s+([\\d\\.,-]+)\\s+has\\s+bad\\s+geometry\\s+near\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+([\\d\\.,-]+)\\s+Can't\\s+compile\\s+displacement\\s+physics,\\s+exiting\\.\\s+Texture\\s+is\\s+([\\w\\/\\\\_\\-\\.]+)"
    },
    {
        "id": 165,
        "title": "WARNING: BSP node with unbounded volume (material: <NO BRUSH>, near ([x], [y], [z]))",
        "category": "vbsp",
        "pattern": "WARNING\\:\\s+BSP\\s+node\\s+with\\s+unbounded\\s+volume\\s+\\(material\\:\\s+\\<NO\\s+BRUSH\\>,\\s+near\\s+\\(([\\d\\.,-]+),\\s+([\\d\\.,-]+),\\s+([\\d\\.,-]+)\\)\\)"
    },
    {
        "id": 167,
        "title": "Error: displacement found on a(n) [entity-type] entity - not supported (entity [entity-id], brush [brush-id])",
        "category": "vbsp",
        "pattern": "Error\\:\\s+displacement\\s+found\\s+on\\s+a\\(n\\)\\s+([\\w\\/\\\\_\\-\\.]+)\\s+entity\\s+\\-\\s+not\\s+supported\\s+\\(entity\\s+([\\d\\.,-]+),\\s+brush\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 66,
        "title": "LoadPortals: couldn't read [mapname].prt",
        "category": "vvis",
        "pattern": "LoadPortals\\:\\s+couldn't\\s+read\\s+([\\w\\/\\\\_\\-\\.]+)\\.prt"
    },
    {
        "id": 67,
        "title": "warning: Vis decompression overrun",
        "category": "vvis",
        "pattern": "warning\\:\\s+Vis\\s+decompression\\s+overrun"
    },
    {
        "id": 68,
        "title": "The map overflows the max portal count ([number] of max 32768)! ",
        "category": "vvis",
        "pattern": "The\\s+map\\s+overflows\\s+the\\s+max\\s+portal\\s+count\\s+\\(([\\d\\.,-]+)\\s+of\\s+max\\s+32768\\)\\!\\s+"
    },
    {
        "id": 69,
        "title": "WARNING: Cluster portals saw into cluster",
        "category": "vvis",
        "pattern": "WARNING\\:\\s+Cluster\\s+portals\\s+saw\\s+into\\s+cluster"
    },
    {
        "id": 70,
        "title": "Leaf (portal [portal-id]) with too many portals. Use vbsp -glview to compile, then glview -portal -portalhighlight X to view the problem.",
        "category": "vvis",
        "pattern": "Leaf\\s+\\(portal\\s+([\\d\\.,-]+)\\)\\s+with\\s+too\\s+many\\s+portals\\.\\s+Use\\s+vbsp\\s+\\-glview\\s+to\\s+compile,\\s+then\\s+glview\\s+\\-portal\\s+\\-portalhighlight\\s+X\\s+to\\s+view\\s+the\\s+problem\\."
    },
    {
        "id": 71,
        "title": "Leaf [visleaf-id] (portal [portal_id]) with too many portals. Use vbsp -glview to compile, then glview -portal -portalhighlight X or -leafhighlight L to view the problem. ",
        "category": "vvis",
        "pattern": "Leaf\\s+([\\d\\.,-]+)\\s+\\(portal\\s+\\[portal_id\\]\\)\\s+with\\s+too\\s+many\\s+portals\\.\\s+Use\\s+vbsp\\s+\\-glview\\s+to\\s+compile,\\s+then\\s+glview\\s+\\-portal\\s+\\-portalhighlight\\s+X\\s+or\\s+\\-leafhighlight\\s+L\\s+to\\s+view\\s+the\\s+problem\\.\\s+"
    },
    {
        "id": 153,
        "title": "fastvis = true",
        "category": "vvis",
        "pattern": "fastvis\\s+\\=\\s+true"
    },
    {
        "id": 72,
        "title": "no samples x",
        "category": "vrad",
        "pattern": "no\\s+samples\\s+x"
    },
    {
        "id": 73,
        "title": "zero area child patch",
        "category": "vrad",
        "pattern": "zero\\s+area\\s+child\\s+patch"
    },
    {
        "id": 74,
        "title": "AllocatedLightmap: lightmap too big to fit in page",
        "category": "vrad",
        "pattern": "AllocatedLightmap\\:\\s+lightmap\\s+too\\s+big\\s+to\\s+fit\\s+in\\s+page"
    },
    {
        "id": 75,
        "title": "MAX_TEXLIGHTS",
        "category": "vrad",
        "pattern": "MAX_TEXLIGHTS"
    },
    {
        "id": 76,
        "title": "Error trying to allocate [number] bytes",
        "category": "vrad",
        "pattern": "Error\\s+trying\\s+to\\s+allocate\\s+([\\d\\.,-]+)\\s+bytes"
    },
    {
        "id": 77,
        "title": "stylenum == MAX_SWITCHED_LIGHTS",
        "category": "vrad",
        "pattern": "stylenum\\s+\\=\\=\\s+MAX_SWITCHED_LIGHTS"
    },
    {
        "id": 78,
        "title": "WARNING: Too many light styles on a face at ([x], [y], [z])",
        "category": "vrad",
        "pattern": "WARNING\\:\\s+Too\\s+many\\s+light\\s+styles\\s+on\\s+a\\s+face\\s+at\\s+\\(([\\d\\.,-]+),\\s+([\\d\\.,-]+),\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 79,
        "title": "[number] degenerate face(s)",
        "category": "vrad",
        "pattern": "([\\d\\.,-]+)\\s+degenerate\\s+face\\(s\\)"
    },
    {
        "id": 80,
        "title": "Could not find lights.rad in lights.rad",
        "category": "vrad",
        "pattern": "Could\\s+not\\s+find\\s+lights\\.rad\\s+in\\s+lights\\.rad"
    },
    {
        "id": 81,
        "title": "Warning: Couldn't open texlight file lights.rad",
        "category": "vrad",
        "pattern": "Warning\\:\\s+Couldn't\\s+open\\s+texlight\\s+file\\s+lights\\.rad"
    },
    {
        "id": 82,
        "title": "Warning: ignoring bad texlight '[texture]' in lights.rad",
        "category": "vrad",
        "pattern": "Warning\\:\\s+ignoring\\s+bad\\s+texlight\\s+'([\\w\\/\\\\_\\-\\.]+)'\\s+in\\s+lights\\.rad"
    },
    {
        "id": 83,
        "title": "Warning: Duplication of texlight '[texture]' in file 'lights.rad'!",
        "category": "vrad",
        "pattern": "Warning\\:\\s+Duplication\\s+of\\s+texlight\\s+'([\\w\\/\\\\_\\-\\.]+)'\\s+in\\s+file\\s+'lights\\.rad'\\!"
    },
    {
        "id": 84,
        "title": "Texture axis perpendicular to face at ([x], [y], [z])",
        "category": "vrad",
        "pattern": "Texture\\s+axis\\s+perpendicular\\s+to\\s+face\\s+at\\s+\\(([\\d\\.,-]+),\\s+([\\d\\.,-]+),\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 85,
        "title": "Luxel axis perpendicular to face at ([x], [y], [z])",
        "category": "vrad",
        "pattern": "Luxel\\s+axis\\s+perpendicular\\s+to\\s+face\\s+at\\s+\\(([\\d\\.,-]+),\\s+([\\d\\.,-]+),\\s+([\\d\\.,-]+)\\)"
    },
    {
        "id": 163,
        "title": "ClipWinding: points exceeded estimate",
        "category": "vrad",
        "pattern": "ClipWinding\\:\\s+points\\s+exceeded\\s+estimate"
    },
    {
        "id": 166,
        "title": "unexpected strips found",
        "category": "vrad",
        "pattern": "unexpected\\s+strips\\s+found"
    },
    {
        "id": -2,
        "title": "unexpected strips found",
        "category": "vrad",
        "pattern": "unexpected\\s+strips\\s+found"
    },
    {
        "id": -1,
        "title": "[entity-type] has _fifty_percent_distance of [number] but _zero_percent_distance of [number]",
        "category": "vrad",
        "pattern": "([\\w\\/\\\\_\\-\\.]+)\\s+has\\s+_fifty_percent_distance\\s+of\\s+([\\d\\.,-]+)\\s+but\\s+_zero_percent_distance\\s+of\\s+([\\d\\.,-]+)"
    },
    {
        "id": 73,
        "title": "zero area child patch",
        "category": "vrad",
        "pattern": "zero\\s+area\\s+child\\s+patch"
    }
];
