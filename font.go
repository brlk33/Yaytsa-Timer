package main

import (
	_ "embed"
	"encoding/base64"
)

// Inter 4.001, Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter),
// SIL Open Font License 1.1. The computer's typeface; the phone keeps its own.
//
//go:embed fonts/Inter.ttf
var interFont []byte

// fontJS hands the font to a page before its first line is read: NavigateToString cannot
// carry it (2 MB at most), and this way the text never changes its shape after it is shown.
func fontJS() string {
	return `(() => { try {
  const s = atob('` + base64.StdEncoding.EncodeToString(interFont) + `'), b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  const f = new FontFace('Inter', b.buffer, { weight: '100 900' });
  document.fonts.add(f); f.load();
} catch (e) {} })();`
}
