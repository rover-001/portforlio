interface InstantleadPreviewProps {
  compact?: boolean;
}

export default function InstantleadPreview({
  compact = false,
}: InstantleadPreviewProps) {
  return (
    <div
      className={`il-preview ${compact ? "compact" : ""}`}
      aria-label="Instantlead Unibox and deliverability workspace interface"
    >
      <div className="il-topbar">
        <div className="il-brand">
          <span className="il-brand-mark" aria-hidden="true" />
          <span>Instantlead</span>
        </div>
        <div className="il-top-tabs">
          <span className="active">Unibox</span>
          <span>Campaigns</span>
          <span>Deliverability</span>
          <span>Booking</span>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px" }}>
          MCP connected
        </span>
      </div>

      <div className="il-body">
        <div className="il-inbox-col">
          <div className="il-col-label">
            <span>Replies</span>
            <span>3 unread</span>
          </div>

          <div className="il-thread selected">
            <div className="il-thread-head">
              <span>Maya Patel</span>
              <span className="il-thread-time">2m</span>
            </div>
            <div className="il-thread-snippet">
              Thursday 2pm works. Send the invite?
            </div>
          </div>

          <div className="il-thread">
            <div className="il-thread-head">
              <span>Daniel Cho</span>
              <span className="il-thread-time">18m</span>
            </div>
            <div className="il-thread-snippet">
              Looping in our head of growth on this.
            </div>
          </div>

          {!compact && (
            <div className="il-thread">
              <div className="il-thread-head">
                <span>Elena Novak</span>
                <span className="il-thread-time">1h</span>
              </div>
              <div className="il-thread-snippet">
                Can you share how warmup limits work?
              </div>
            </div>
          )}
        </div>

        <div className="il-detail-col">
          <div>
            <div className="il-detail-head">
              <div>
                <div className="il-detail-title">Re: Outbound workflow setup</div>
                <div className="il-detail-sub">
                  maya@northstarlabs.co · Seed Founders Q4
                </div>
              </div>
              <span className="il-intent">Interested</span>
            </div>

            <div className="il-message" style={{ marginTop: compact ? 6 : 10 }}>
              <p>
                Hey Parth, we have been juggling three different tools just to
                track replies and domain health.
              </p>
              {!compact && (
                <p>
                  Thursday at 2pm works well to walk through Unibox and booking
                  sync. Feel free to drop your calendar link.
                </p>
              )}
            </div>
          </div>

          <div className="il-diag-grid">
            <div className="il-diag-cell">
              <span className="il-diag-k">SPF / DKIM</span>
              <span className="il-diag-v accent">Aligned</span>
            </div>
            <div className="il-diag-cell">
              <span className="il-diag-k">DMARC</span>
              <span className="il-diag-v">Enforced</span>
            </div>
            <div className="il-diag-cell">
              <span className="il-diag-k">Bounce guard</span>
              <span className="il-diag-v">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
