const TabsBlock = ({ tabs = [] }) => {
  if (!tabs.length) return null
  return (
    <div className="block block-tabs">
      {tabs.map((tab, idx) => (
        <div key={idx} className="block-tabs__tab">
          {tab.tabTitle && <strong>{tab.tabTitle}</strong>}
          {tab.tabText && <div dangerouslySetInnerHTML={{ __html: tab.tabText }} />}
        </div>
      ))}
    </div>
  )
}

export default TabsBlock

