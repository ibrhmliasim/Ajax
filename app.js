/* -------------------------------------------------------------------------------
 *
 * 演習課題　実装例
 *
 * @author: morita
 * @version: 1.0
 *
 ---------------------------------------------------------------------------------*/

    // 都道府県のJS配列
    const prefectures = [
        {
            category_id:"1",
            category_name:"東京都"
        },
        {
            category_id:"2",
            category_name:"神奈川県"
        },
        {
            category_id:"3",
            category_name:"埼玉県"
        },
        {
            category_id:"4",
            category_name:"千葉県"
        },
        {
            category_id:"5",
            category_name:"茨城県"
        },
        {
            category_id:"6",
            category_name:"群馬県"
        },
        {
            category_id:"7",
            category_name:"栃木県"
        },
        {
            category_id:"8",
            category_name:"大阪府"
        },
        {
            category_id:"9",
            category_name:"京都府"
        },
        {
            category_id:"10",
            category_name:"兵庫県"
        },
        {
            category_id:"11",
            category_name:"和歌山県"
        },
        {
            category_id:"12",
            category_name:"奈良県"
        },
        {
            category_id:"13",
            category_name:"滋賀県"
        },
        {
            category_id:"14",
            category_name:"三重県"
        },
        {
            category_id:"15",
            category_name:"愛知県"
        },
    ];

    //　フィルター
    let currentData = [];

$(function () {

    /* loadData(txtPath)　は、.txtファイルを読み込み、
       JSONに変換してデータをcurrentDataに変数に保存しテーブルに表示します */
    function loadData (txtPath) {
        $.ajax({
            method: "GET",
            url: txtPath,
            dataType: 'text'
        })
        .done(function (resText) {
            let data;
            try {
                data = JSON.parse(resText) //txtファイルをJSONに変換しようとしています
            } catch (e) {
                alert("JSONの読み込みに失敗しました");
                return;
            }

            currentData = data.member_list;
            renderTable(currentData);
        });
    };

    // テーブルをレンダリングする関数
    function renderTable (dataList) {
        const $tbody = $('#data-table tbody');
        // 古いデータが複製されないようにします
        $tbody.empty();

        $.each(dataList, function(index, member) {
            // 必要な情報を簡単に抽出してモーダルに挿入できるように、data-*属性を追加します
            const $row = $(`
                <tr
                    data-no="${member.no}"
                    data-name="${member.name}"
                    data-address="${member.address}"
                    data-id="${member.id}" >

                    <td>${member.no}</td>
                    <td>${member.name}</td>
                    <td>${member.address}</td>
                </tr>
            `);
            $tbody.append($row);
        });
    };

    // 両方のフィールドを同時にフィルターする (名前と都道府県)
    function filterData () {
        // <input> からtxtを取得し、小文字にする
        const keyword = $('#search-name').val().trim().toLowerCase();
        // <select> から選択された都道府県を取る
        const selectedId = $('#search-address').val();

        const filtered = currentData.filter(function (member) {
            // 名前は部分的に一致する
            const matchesName = member.name.toLowerCase().includes(keyword);
            // 都道府県が選択されていないか、category_id が一致している
            const matchesPref = selectedId ? String(member.category_id) === selectedId : true;

            return matchesName && matchesPref;
        });

        renderTable(filtered);
        return;
    }

    // フィルタリングする都道府県のリストと既成の <select> を取得します
    function populatePrefectures () {
        const $select = $('#search-address');
        // 古い <options> の削除
        $select.empty();
        // デフォルトで <select> タグに都道府県を追加する
        $select.append('<option selected disabled value="">都道府県を選択</option>');

        $.each(prefectures, function(index, pref) {
            $select.append(`<option value="${pref.category_id}">${pref.category_name}</option>`);
        })
    };
    populatePrefectures();


    $('#group1-btn, #group2-btn').on('click', function () {
        $('#search-name').val('');
        $('#search-address').val('')
        const file = $(this).data('file');
        loadData(file);
    });

    $('#search-name').on('input', filterData);
    $('#search-address').on('change', filterData);

    // <table> 内の <tr> タグを使用してクリックイベントを処理し、クリック可能にしてモーダルダイアログを開くために使用します。
    $('#data-table tbody').on('click', 'tr', function () {
        const { no, name, address, id } = $(this).data();

        // モーダルダイアログを開いた後、<tr> タグをクリックすると、クリックしたオブジェクトに関する情報が表示されます。
        $('#modal-body').html(
            `No.${no}<br> 名前：${name}<br> 都道府県：${address}<br> ID： ${id}`
        );

        const modal = new bootstrap.Modal($('#modal-window'));
        modal.show();
    });

});