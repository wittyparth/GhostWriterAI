import pathlib
d = pathlib.Path(__file__).resolve().parent
exec(compile((d / "head.py").read_text() + "\n" + (d / "posts.py").read_text(), "build_all", "exec"))
