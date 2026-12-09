"""brand-tokens.css(원본) -> source/tokens.css(화면용 사본). 글꼴 경로만 바꾼다.
원본을 고친 뒤 항상 이 스크립트를 돌린다: python sync-tokens.py"""
from pathlib import Path
root = Path(__file__).parent
src = (root / 'brand-tokens.css').read_text(encoding='utf-8')
out = '/* 자동 생성 — 고치지 말 것. 원본: ../brand-tokens.css (python sync-tokens.py) */\n' + src.replace("url('source/fonts/", "url('fonts/")
(root / 'source' / 'tokens.css').write_text(out, encoding='utf-8')
print('ok', len(out))
