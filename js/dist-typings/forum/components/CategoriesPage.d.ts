import Page from 'flarum/common/components/Page';
import ItemList from 'flarum/common/utils/ItemList';
import type { IPageAttrs } from 'flarum/common/components/Page';
import type Mithril from 'mithril';
export default class CategoriesPage extends Page {
    tags: any[];
    loading: boolean;
    oninit(vnode: Mithril.Vnode<IPageAttrs, this>): void;
    view(): JSX.Element;
    hero(): JSX.Element;
    sidebar(): JSX.Element;
    contentItems(): ItemList<unknown>;
    oncreate(vnode: Mithril.VnodeDOM<IPageAttrs, this>): void;
}
