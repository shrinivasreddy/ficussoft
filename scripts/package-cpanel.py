"""Package the static build with Unix permissions suitable for cPanel."""
from argparse import ArgumentParser
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
source = root / '.next-cpanel'
parser = ArgumentParser(description=__doc__)
parser.add_argument('archive', nargs='?', type=Path, default=root / 'outputs' / 'ficussoft-cpanel.zip')
archive = parser.parse_args().archive.resolve()
if archive.is_relative_to(source):
    parser.error('The archive must be outside the export directory.')
required = ('index.html', 'privacy/index.html', '404.html', '.htaccess', 'robots.txt', 'sitemap.xml')
missing = [name for name in required if not (source / name).is_file()]
if missing:
    parser.error('Run the cPanel build first. Missing files: ' + ', '.join(missing))
if archive.exists():
    parser.error(f'Release archive already exists: {archive}')
archive.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(archive, 'x', compression=ZIP_DEFLATED) as bundle:
    for path in sorted(source.rglob('*')):
        name = path.relative_to(source).as_posix()
        info = ZipInfo(name + '/' if path.is_dir() else name)
        info.create_system = 3
        info.external_attr = ((0o40755 if path.is_dir() else 0o100644) << 16)
        info.compress_type = ZIP_DEFLATED
        bundle.writestr(info, b'' if path.is_dir() else path.read_bytes())
print(archive)
