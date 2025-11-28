export function Tabs(props) {
    const tabs = ['All', 'Open', 'Completed'];
    const { todos , selectedTab , setSelectedTab } = props;

    return (
        <nav>
            {tabs.map((tab, tabIndex) => {
                const numToAssign =
                    tab === 'All'
                        ? todos.length
                        : tab === 'Open'
                        ? todos.filter(val => !val.complete).length
                        : todos.filter(val => val.complete).length;

                return (
                    <button key={tabIndex} 
                    onClick={()=>{
                        setSelectedTab(tab) ; 
                    }}
                    className={"tab-button "+ (
                        tab==selectedTab ? " tab-selected " : " "
                    )}>
                        <h4>
                            {tab} <span>({numToAssign})</span>
                        </h4>
                    </button>
                );
            })}
            <hr></hr>
        </nav>
    );
}
