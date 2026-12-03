package kr.agfguide.atlas;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceError;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Hosts the packaged guide at a stable origin so visits and schedules survive app restarts. */
public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/";
    private static final String SCROLL_STATE = "guide_scroll_y";
    private static final String FILE_DOCUMENT = "file:///android_asset/index.html";
    private boolean fileFallback;
    private int savedScrollY;
    private WebView guide;
    private boolean handlingBack;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.WHITE);
        guide = new WebView(this);
        frame.addView(guide, FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT);
        setContentView(frame);
        fitSystemBars(frame);

        WebSettings settings = guide.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setBlockNetworkImage(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        guide.setWebViewClient(new GuideClient());
        savedScrollY = state == null ? 0 : state.getInt(SCROLL_STATE, 0);
        // Keep the origin used by v1 for itineraries. Stream the self-contained page from the APK.
        guide.loadUrl(HOME);

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
    }

    private void fitSystemBars(FrameLayout frame) {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            window.setDecorFitsSystemWindows(false);
            window.setStatusBarColor(Color.TRANSPARENT);
            window.setNavigationBarColor(Color.TRANSPARENT);
            WindowInsetsController controller = window.getInsetsController();
            if (controller != null) {
                int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                controller.setSystemBarsAppearance(light, light);
            }
            frame.setOnApplyWindowInsetsListener((view, insets) -> {
                int types = WindowInsets.Type.systemBars() | WindowInsets.Type.ime()
                        | WindowInsets.Type.displayCutout();
                Insets safe = insets.getInsets(types);
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
            frame.requestApplyInsets();
        } else {
            window.setStatusBarColor(Color.WHITE);
            window.setNavigationBarColor(Color.WHITE);
            window.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putInt(SCROLL_STATE, guide.getScrollY());
    }

    @Override
    public void onBackPressed() {
        handleBack();
    }

    private void handleBack() {
        if (handlingBack) return;
        handlingBack = true;
        // The guide layers its image viewer above booth details above the booth directory.
        guide.evaluateJavascript("(function(){var dialogs=document.querySelectorAll('dialog[open]');"
                + "if(!dialogs.length)return false;dialogs[dialogs.length-1].close();return true;})()", handled -> {
            handlingBack = false;
            if (isFinishing() || isDestroyed() || "true".equals(handled)) return;
            if (guide.canGoBack()) guide.goBack(); else finish();
        });
    }

    @Override
    protected void onDestroy() {
        if (guide.getParent() instanceof FrameLayout) ((FrameLayout) guide.getParent()).removeView(guide);
        guide.destroy();
        super.onDestroy();
    }

    private static boolean isGuide(Uri uri) {
        return "https".equalsIgnoreCase(uri.getScheme()) && HOST.equalsIgnoreCase(uri.getAuthority());
    }

    private static boolean isGuideDocument(Uri uri) {
        return isGuide(uri) && "/".equals(uri.getPath());
    }

    private static boolean isBundledFile(Uri uri) {
        return "file".equals(uri.getScheme()) && (uri.getAuthority() == null || uri.getAuthority().isEmpty())
                && "/android_asset/index.html".equals(uri.getPath());
    }

    private final class GuideClient extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (isGuide(uri)) return !isGuideDocument(uri);
            if ("file".equals(uri.getScheme())) return !isBundledFile(uri);
            String scheme = uri.getScheme();
            if (request.isForMainFrame() && uri.getHost() != null
                    && ("https".equalsIgnoreCase(scheme) || "http".equalsIgnoreCase(scheme))) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE));
                } catch (ActivityNotFoundException ignored) {
                    Toast.makeText(MainActivity.this, "링크를 열 수 있는 브라우저가 없습니다.", Toast.LENGTH_SHORT).show();
                }
            }
            return true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            if (savedScrollY != 0) {
                int y = savedScrollY;
                savedScrollY = 0;
                view.post(() -> view.scrollTo(0, y));
            }
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (!fileFallback && request.isForMainFrame() && isGuideDocument(request.getUrl())) {
                fileFallback = true;
                view.loadUrl(FILE_DOCUMENT);
            }
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (request.isForMainFrame() && isGuideDocument(uri)) {
                try {
                    return new WebResourceResponse("text/html", "UTF-8", 200, "OK",
                            java.util.Collections.singletonMap("Cache-Control", "no-store"),
                            getAssets().open("index.html"));
                } catch (IOException error) {
                    return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                            new ByteArrayInputStream(new byte[0]));
                }
            }
            if (isBundledFile(uri) || "data".equals(uri.getScheme()) || "about".equals(uri.getScheme())) {
                return null;
            }
            // Images, fonts, styles and programs never need an HTTP subresource.
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                    new ByteArrayInputStream(new byte[0]));
        }
    }
}
