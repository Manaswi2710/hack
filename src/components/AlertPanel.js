function AlertPanel({ items }) {

  const alerts =
  items.filter(
   i => i.needsReorder
  );

  return (

    <div>

      <h2>
        Alerts
      </h2>

      {
        alerts.map(item => (

          <div
            key={item._id}
            className="alert"
          >

            <h4>
              {item.name}
            </h4>

            <p>
              {item.alertReason}
            </p>

          </div>

        ))
      }

    </div>

  );
}

export default AlertPanel;