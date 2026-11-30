package com.brlk33.yaytsatimer;

import android.graphics.drawable.Icon;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

/** A "Фокус" tile in the quick settings shade: the same switch as the widget. */
public class FocusTile extends TileService {
    @Override
    public void onStartListening() {
        draw();
    }

    @Override
    public void onClick() {
        showDialog(FocusToggle.dialog(this));
    }

    private void draw() {
        Tile t = getQsTile();
        if (t == null) return;
        long now = System.currentTimeMillis();
        long until = Focus.until(this, Focus.cfg(this), now);
        boolean ru = Focus.ru(this);
        t.setIcon(Icon.createWithResource(this, R.drawable.ic_shield));
        t.setLabel(ru ? "Фокус" : "Focus");
        t.setState(until > 0 ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        if (android.os.Build.VERSION.SDK_INT >= 29) t.setSubtitle(until > 0 ? FocusWidget.timeText(this, until, ru) : (ru ? "выключен" : "off"));
        t.updateTile();
    }
}
